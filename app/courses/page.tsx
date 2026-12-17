import Link from "next/link";

export default function CoursesPage() {
  return <main><h1>Каталог курсов</h1><div className="card"><p>Выберите динамическую страницу курса.</p><ul><li><Link href="/courses/1">Курс 1: Next.js App Router</Link></li><li><Link href="/courses/2">Курс 2: TypeScript</Link></li><li><Link href="/courses/3">Курс 3: React</Link></li></ul></div></main>;
}
