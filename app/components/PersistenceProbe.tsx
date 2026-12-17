"use client";

import { useState } from "react";

export default function PersistenceProbe({ label }: { label: string }) {
  const [count, setCount] = useState(0);
  return <div className="layout-box"><strong>{label === "layout" ? "layout.tsx" : "template.tsx"}</strong>{" "}<span>нажатий: {count}</span>{" "}<button onClick={() => setCount((value) => value + 1)}>+1</button></div>;
}
