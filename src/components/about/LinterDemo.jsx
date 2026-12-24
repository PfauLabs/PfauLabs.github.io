// Mini editor for direction 03: one real rule per linter. Snippets and diagnostics follow each tool's
// docs (rule pages / README examples, shortened); the tool output stays in English, as the tools print it.
import { useState } from "react";

const DEMOS = [
  {
    lang: "TypeScript",
    tool: "tsuka",
    file: "src/service.ts",
    code: ['import { findUser, type User } from "./db";', "", "export const loadUser = (id: string): User =>", "  findUser(id);"],
    at: [3, 14, 8],
    severity: "error",
    rule: "pass-through",
    message: "`loadUser` only passes its arguments on: loadUser → findUser",
    fix: "call `findUser` directly and remove `loadUser`",
    cli: "npx @pfaulabs/tsuka check",
    keywords: ["import", "from", "type", "export", "const"],
  },
  {
    lang: "Rust",
    tool: "korsai",
    file: "crates/storage/src/lib.rs",
    code: [
      "pub fn cache_header(key: &str) -> String {",
      '    format!("v1:{key}")',
      "}",
      "#[cfg(test)]",
      "mod tests {",
      "    #[test] fn header() {",
      '        let h = super::cache_header("a");',
      '        assert_eq!(h, "v1:a");',
      "    }",
      "}",
    ],
    at: [1, 8, 12],
    severity: "error",
    rule: "unwired-code",
    message: "`storage::cache_header` is only referenced from tests (1 test reference)",
    fix: "delete `storage::cache_header` and the tests that only exercise it, or call it from production code",
    cli: "korsai check",
    keywords: ["pub", "fn", "mod", "let", "super"],
  },
  {
    lang: "Kotlin",
    tool: "kotachi",
    file: "src/main/kotlin/demo/Services.kt",
    code: [
      "interface UserRepository {",
      "    fun find(id: String): User?",
      "}",
      "",
      "class UserRepositoryImpl(",
      "    private val db: Map<String, User>,",
      ") : UserRepository {",
      "    override fun find(id: String) = db[id]",
      "}",
    ],
    at: [1, 11, 14],
    severity: "warning",
    rule: "single-impl-abstraction",
    message: "interface `UserRepository` has one implementation, `UserRepositoryImpl`, and no test double",
    fix: "delete interface `UserRepository` and use `UserRepositoryImpl` directly",
    cli: "./gradlew kotachiCheck",
    keywords: ["interface", "fun", "class", "private", "val", "override"],
  },
  {
    lang: "Java",
    tool: "jakiri",
    file: "src/main/java/com/example/Cache.java",
    code: [
      "public class Cache {",
      "    private final List<String> auditLog =",
      "        new ArrayList<>();",
      "",
      "    public void put(String key) {",
      "        auditLog.add(key);",
      "    }",
      "}",
    ],
    at: [2, 32, 8],
    severity: "error",
    rule: "write-only-state",
    message: "field `com.example.Cache.auditLog` is written 2 time(s) but never read",
    fix: "delete field `auditLog` and its dead writes, or read the stored value where intended",
    cli: "./gradlew jakiriCheck",
    keywords: ["public", "class", "private", "final", "new", "void"],
  },
];

// Tiny highlighter: strings, attributes/macros, keywords, Types. Enough for six-line snippets.
function highlight(line, keywords) {
  const out = [];
  const re = /("(?:[^"\\]|\\.)*")|(#\[[^\]]*\]|\w+!)|\b([A-Za-z_]\w*)\b/g;
  let last = 0;
  for (const m of line.matchAll(re)) {
    if (m.index > last) out.push(line.slice(last, m.index));
    const [tok, str, attr, word] = m;
    const cls = str ? "tk-str" : attr ? "tk-attr" : keywords.includes(word) ? "tk-kw" : /^[A-Z]/.test(word) ? "tk-type" : "";
    out.push(cls ? <span key={m.index} className={cls}>{tok}</span> : tok);
    last = m.index + tok.length;
  }
  out.push(line.slice(last));
  return out;
}

export default function LinterDemo() {
  const [i, setI] = useState(0);
  const d = DEMOS[i];
  const [row, col, len] = d.at;
  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = (i + step + DEMOS.length) % DEMOS.length;
    setI(next);
    e.currentTarget.parentElement.children[next].focus();
  };
  return (
    <div className="editor">
      <div className="editor-tabs" role="tablist" aria-label="Linter demo">
        {DEMOS.map((x, n) => (
          <button
            key={x.tool}
            type="button"
            role="tab"
            id={`lint-tab-${x.tool}`}
            aria-selected={n === i}
            aria-controls="lint-panel"
            tabIndex={n === i ? 0 : -1}
            className={n === i ? "active" : ""}
            onClick={() => setI(n)}
            onKeyDown={onKey}
          >
            {x.lang}
          </button>
        ))}
      </div>
      <div id="lint-panel" role="tabpanel" aria-labelledby={`lint-tab-${d.tool}`}>
        <div className="editor-file">{d.file}</div>
        <pre className="editor-code" key={d.tool}>
          {d.code.map((l, n) => (
            <div className={`editor-line${n + 1 === row ? " flagged" : ""}`} key={n}>
              <span className="editor-ln">{n + 1}</span>
              <code>
                {n + 1 === row ? (
                  <>
                    {highlight(l.slice(0, col - 1), d.keywords)}
                    <span className={`squiggle ${d.severity}`}>{highlight(l.slice(col - 1, col - 1 + len), d.keywords)}</span>
                    {highlight(l.slice(col - 1 + len), d.keywords)}
                  </>
                ) : (
                  highlight(l, d.keywords) || " "
                )}
              </code>
            </div>
          ))}
        </pre>
        <div className="editor-diag" key={`${d.tool}-diag`}>
          <div>
            <span className={`diag-sev ${d.severity}`}>{d.severity}[{d.rule}]</span>: {d.message}
          </div>
          <div className="diag-loc">--&gt; {d.file}:{row}:{col}</div>
          <div className="diag-fix">= fix: {d.fix}</div>
        </div>
        <div className="editor-cli">
          <span aria-hidden="true">$</span> {d.cli}
        </div>
      </div>
    </div>
  );
}
