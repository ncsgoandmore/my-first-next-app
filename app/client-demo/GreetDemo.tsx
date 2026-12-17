"use client";

import { useState } from "react";
import { greet } from "../actions";

export default function GreetDemo() {
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  async function handleClick() {
    setPending(true);
    try { setMessage(await greet("Студент")); } finally { setPending(false); }
  }
  return <div className="card"><button onClick={handleClick} disabled={pending}>{pending ? "Отправка..." : "Поздороваться"}</button><p>{message}</p></div>;
}
