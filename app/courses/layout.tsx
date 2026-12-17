import type { ReactNode } from "react";
import Link from "next/link";

export default function CoursesLayout({ children }: { children: ReactNode }) {
  return <section><div className="demo-strip"><h2>Раздел «Курсы»</h2><p>Этот заголовок находится во вложенном courses/layout.tsx и общий для всех курсов.</p></div><aside><strong>Курсы</strong><Link href="/courses/1">Next.js</Link><Link href="/courses/2">TypeScript</Link><Link href="/courses/3">React</Link></aside><div className="course-content">{children}</div></section>;
}
