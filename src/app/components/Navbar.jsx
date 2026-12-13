"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/services", label: "Servicios" },
  { href: "/projects", label: "Proyectos" },
  { href: "/cv", label: "Currículum" },
  { href: "/contact", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav lang="es" aria-label="Navegación principal" className="flex w-full flex-wrap justify-center gap-1 border-b border-gray-300 px-3 py-4 dark:border-gray-700 sm:gap-4">
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          className={`rounded px-3 py-2 transition hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-offset-2 dark:hover:bg-gray-800 sm:px-4 ${pathname === href ? "font-bold underline" : ""}`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
