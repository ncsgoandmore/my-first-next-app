"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [{ href: "/", label: "Главная" }, { href: "/about", label: "О нас" }, { href: "/blog", label: "Блог" }, { href: "/courses", label: "Курсы" }];

export default function Nav() {
  const pathname = usePathname();
  return <nav aria-label="Основная навигация">{links.map((link) => {
    const active = link.href === "/" ? pathname === "/" : pathname === link.href || pathname.startsWith(link.href + "/");
    return <Link key={link.href} href={link.href} className={active ? "active" : ""} aria-current={active ? "page" : undefined}>{link.label}</Link>;
  })}</nav>;
}
