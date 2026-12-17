import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Nav from "./components/Nav";
import PersistenceProbe from "./components/PersistenceProbe";

export const metadata: Metadata = { title: "Моё первое приложение Next.js", description: "Практическая работа: App Router, Server и Client Components" };

interface RootLayoutProps { children: ReactNode; }

export default function RootLayout({ children }: RootLayoutProps) {
  return <html lang="ru"><body><Nav /><div className="demo-strip"><PersistenceProbe label="layout" /></div>{children}</body></html>;
}
