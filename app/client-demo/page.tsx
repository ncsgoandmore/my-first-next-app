"use client";

import { useState } from "react";
import GreetDemo from "./GreetDemo";

export default function ClientDemo() {
  const [count, setCount] = useState(0);
  console.log("Client Component: сообщение появляется в консоли браузера");
  return <main><h1>Client Component</h1><div className="card"><p>Этот компонент выполняется в браузере после гидратации, поэтому использует состояние и обработчик onClick.</p><button onClick={() => setCount((value) => value + 1)}>Кликов: {count}</button></div><h2>Вызов серверной функции</h2><p>Кнопка ниже вызывает Server Action greet из файла actions.ts.</p><GreetDemo /></main>;
}
