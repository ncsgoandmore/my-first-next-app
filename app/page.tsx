import Link from "next/link";

export default function HomePage() {
  return <main><h1>Главная</h1><p>Многостраничный учебный проект по маршрутизации Next.js App Router.</p><div className="card"><h2>Разделы сайта</h2><ul><li><Link href="/about">О нас</Link></li><li><Link href="/blog">Блог</Link></li><li><Link href="/courses">Курсы</Link></li><li><Link href="/server-demo">Server Component</Link></li><li><Link href="/client-demo">Client Component</Link></li></ul></div></main>;
}
