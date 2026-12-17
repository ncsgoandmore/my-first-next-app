import Link from "next/link";

export default function BlogPage() {
  return <main><h1>Блог</h1><div className="card"><p>Это статический маршрут /blog со своим файлом page.tsx.</p><ul><li><Link href="/blog/nextjs-vvedenie">Введение в Next.js</Link></li><li><Link href="/blog/react-osnovy">Основы React</Link></li></ul></div></main>;
}
