import Link from "next/link";

export default async function CommentPage({ params }: { params: Promise<{ id: string; commentId: string }> }) {
  const { id, commentId } = await params;
  return <article><p>Вложенный динамический маршрут</p><h1>Комментарий: {commentId}</h1><div className="card"><p>Статья: {id}</p><p>Значения параметров получены из URL и типизированы в params.</p><Link href={`/blog/${id}`}>Вернуться к статье</Link></div></article>;
}
