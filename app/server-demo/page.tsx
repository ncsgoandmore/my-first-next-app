export default async function ServerDemo() {
  const time = new Date().toISOString();
  console.log("Server Component: сообщение выводится в терминале сервера");
  return <main><h1>Server Component</h1><div className="card"><p>Компонент выполняется на сервере. Его код не отправляется в браузер как клиентский JavaScript.</p><p>Время на сервере: {time}</p></div></main>;
}
