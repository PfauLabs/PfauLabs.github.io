// Creative+ editor demo: nodes, wires and the two compositions (wide / narrow screens).
// Node contents follow the real editor screenshot; "send" is the node the demo adds.
// `selected` = gold outline at rest, as in the screenshot (the function's nodes are selected there).
// Geometry: a node is HEADER px of title, then rows of ROW px; ports sit on the row's centre line.
export const HEADER = 38;
export const ROW = 22;
export const PAD = 6;

// The name a person gives the function in its Name field. The editor falls back to the node's internal
// id (fn-d7409ee5 on the screenshot) only while the function is unnamed, so the demo shows a real name.
const FN_NAME = "updateTest";

// Port colours of the original editor
const PINK = "#e65aa8";
const BLUE = "#5b8def";
const GOLD = "#d9a23a";

// Row kinds: exec (in/out arrows), in/out (data ports), field (label + value box)
export const NODES = {
  fn: {
    title: "Function", sub: "control", head: "#1f6b5c", icon: "command", selected: true, w: 150,
    rows: [{ out: "exec", label: "exec", align: "right" }, { field: "Name", value: FN_NAME }],
  },
  update: {
    title: "Update test", sub: "action", head: "#2c5587", icon: "potion", selected: true, w: 178,
    rows: [
      { in: "exec", out: "exec", label: "exec" },
      { field: "Variable", value: "test" },
      { in: "data", color: PINK, label: "value", field: "", value: "" },
      { field: "Update Op", value: "set" },
      { out: "data", color: PINK, label: "old", align: "right" },
      { out: "data", color: PINK, label: "result", align: "right" },
    ],
  },
  ret: {
    title: "Return From Function", sub: `in ${FN_NAME}`, head: "#2c5587", icon: "command", w: 180,
    rows: [{ in: "exec", label: "exec" }],
  },
  fout: {
    title: "Function Output", sub: `in ${FN_NAME}`, head: "#2f6a3b", icon: "command", selected: true, w: 180,
    rows: [
      { in: "data", color: PINK, label: "value" },
      { field: "Operand Kind", value: "String" },
      { field: "Name", value: "" },
      { field: "Generic", value: "off" },
    ],
  },
  swap: {
    title: "On Swap Hands", sub: "event", head: "#8a3428", icon: "diamond", w: 170,
    rows: [
      { out: "exec", label: "exec", align: "right" },
      { out: "data", color: BLUE, label: "player", align: "right" },
      { out: "data", color: GOLD, label: "mainHandItem", align: "right" },
      { out: "data", color: GOLD, label: "offHandItem", align: "right" },
      { out: "data", color: GOLD, label: "location", align: "right" },
    ],
  },
  call: {
    title: "Call Function", sub: "action", head: "#2c5587", icon: "pickaxe", w: 180,
    rows: [
      { in: "exec", out: "exec", label: "exec" },
      { field: "Function", value: FN_NAME },
      { out: "data", color: PINK, label: "functionOutput", align: "right" },
    ],
  },
  send: {
    title: "Send Message", sub: "action", head: "#2c5587", icon: "feather", w: 180, demo: true,
    rows: [
      { in: "exec", out: "exec", label: "exec" },
      { in: "data", color: BLUE, label: "player" },
      { field: "Text", value: "hi", id: "text" },
    ],
  },
};

// [node, row, side]; side "out" = right edge, "in" = left edge
export const EDGES = {
  e1: { from: ["fn", 0], to: ["update", 0], kind: "exec" },
  e2: { from: ["update", 0], to: ["ret", 0], kind: "exec" },
  e3: { from: ["update", 5], to: ["fout", 0], kind: "data", color: PINK },
  // made during the demo
  swapCall: { from: ["swap", 0], to: ["call", 0], kind: "exec", demo: true },
  callSend: { from: ["call", 0], to: ["send", 0], kind: "exec", demo: true },
  player: { from: ["swap", 1], to: ["send", 1], kind: "data", color: BLUE, demo: true },
};

// World size and node positions per composition; the demo drags `dragNode` by `drag`
export const LAYOUTS = {
  wide: {
    w: 640, h: 500, // bottom strip stays free for the minimap
    pos: {
      fn: [14, 22], update: [192, 14], ret: [400, 22], fout: [400, 124],
      swap: [14, 252], call: [214, 292], send: [430, 300],
    },
    drag: [32, -8], rest: [345, 236], pan: [-26, -12],
  },
  narrow: {
    w: 384, h: 700,
    pos: {
      // right column starts lower so the Expand button never sits on a title
      fn: [8, 14], update: [200, 44], ret: [200, 240], fout: [200, 336],
      swap: [8, 132], call: [8, 324], send: [200, 504],
    },
    drag: [-6, 8], rest: [100, 620], pan: [-10, -16],
  },
};

export const LOOP = 18; // seconds
export const TYPED = "Welcome!";

// 8×8 pixel icons in the spirit of the Minecraft items the editor uses (drawn here, no image files).
// Each string row is 8 chars; a char maps to a colour, "." is transparent.
export const ICONS = {
  command: { c: { o: "#c7773e", d: "#8a4b22", g: "#9aa3ab", k: "#3a3f45" }, px: ["oooooooo", "oddddddo", "odggggdo", "odgkkgdo", "odgkkgdo", "odggggdo", "oddddddo", "oooooooo"] },
  potion: { c: { w: "#e8eef5", b: "#5b8def", l: "#9cc3ff" }, px: ["...ww...", "...ww...", "..w..w..", ".wbbbbw.", ".wblbbw.", ".wbbbbw.", ".wbbbbw.", "..wwww.."] },
  diamond: { c: { c: "#4fe0d0", l: "#b8fff6", d: "#1f9c90" }, px: ["..cccc..", ".clllcc.", "cclccccc", "cccccccd", ".ccccdd.", "..cddd..", "...dd...", "........"] },
  pickaxe: { c: { g: "#bfc6cc", s: "#8a6a3e" }, px: [".gggggg.", "g......g", "...ss...", "...ss...", "...ss...", "...ss...", "...ss...", "...ss..."] },
  feather: { c: { w: "#f1f1f1", g: "#b9c0c8", s: "#8a6a3e" }, px: [".....ww.", "....www.", "...wwg..", "..wwg...", ".wwg....", ".wg.....", "s.......", "........"] },
};
