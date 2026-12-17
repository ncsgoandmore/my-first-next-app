import Link from "next/link";

export async function generateStaticParams() {
  return [{ id: "nextjs-vvedenie" }, { id: "react-osnovy" }];
}

export default async function BlogPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const titles: Record<string, string> = { "nextjs-vvedenie": "Введение в Next.js", "react-osnovy": "Основы React" };
  return <article><p>Учебный блог</p><h1>Статья: {id}</h1><div className="card"><h2>{titles[id] ?? "Материал"}</h2><p>Динамический сегмент [id] получил значение «{id}».</p><Link href={`/blog/${id}/c1`}>Открыть комментарий c1</Link></div></article>;
}
