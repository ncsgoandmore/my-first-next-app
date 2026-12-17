import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = { title: "Моё первое приложение Next.js", description: "Практическая работа: App Router, Server и Client Components" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body><nav><Link href="/">Главная</Link><Link href="/about">О проекте</Link><Link href="/blog/nextjs-vvedenie">Блог</Link></nav>{children}</body></html>;
}
