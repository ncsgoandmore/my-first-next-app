import Link from "next/link";

export default function HomePage() {
  return <main><h1>Главная</h1><p>Учебный проект по Next.js и файловой маршрутизации App Router.</p><div className="card"><h2>Полезные страницы</h2><ul><li><Link href="/about">О проекте</Link></li><li><Link href="/blog/nextjs-vvedenie">Введение в Next.js</Link></li><li><Link href="/blog/react-osnovy">Основы React</Link></li></ul></div></main>;
}
