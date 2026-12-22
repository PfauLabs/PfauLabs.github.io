import { useState } from "react";

const GRADS = ["green", "violet", "orange", "blue"];
const initials = (n) => n.split(/\s+/).map((w) => w[0]).join("").slice(0, 2);

export default function Avatar({ m, size = 72 }) {
  const [broken, setBroken] = useState(false);
  const style = { width: size, height: size, fontSize: size / 3 };
  if (m.avatar && !broken) {
    return <img className="avatar" src={m.avatar} alt="" style={style} onError={() => setBroken(true)} />;
  }
  const grad = GRADS[[...m.id].reduce((a, c) => a + c.charCodeAt(0), 0) % GRADS.length];
  return <span className={`avatar grad-${grad}`} style={style} aria-hidden="true">{initials(m.name)}</span>;
}
