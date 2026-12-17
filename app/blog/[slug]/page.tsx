export async function generateStaticParams() {
  return [{ slug: "nextjs-vvedenie" }, { slug: "react-osnovy" }];
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const titles: Record<string, string> = { "nextjs-vvedenie": "Введение в Next.js", "react-osnovy": "Основы React" };
  return <article><p>Учебный блог</p><h1>Статья: {slug}</h1><div className="card"><h2>{titles[slug] ?? "Материал"}</h2><p>Эта страница создана динамическим маршрутом и подготовлена на этапе сборки с помощью generateStaticParams.</p></div></article>;
}
