import Link from "next/link";

export default function AboutPage() {
  return <main><h1>О нас</h1><p>Мы изучаем Next.js и файловую маршрутизацию App Router.</p><div className="card"><h2>Как проверить layout и template</h2><p>Нажмите «+1» в блоке layout и в блоке template, затем перейдите по ссылке ниже.</p><p>layout.tsx сохраняет состояние при переходе между дочерними страницами, а template.tsx создаёт новый экземпляр и сбрасывает счётчик.</p><Link href="/blog">Перейти в блог</Link></div></main>;
}
