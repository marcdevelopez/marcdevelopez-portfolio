"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localizedPath } from "@/lib/portfolio-i18n";

const links = [
  { href: "/", es: "Inicio", en: "Home" },
  { href: "/services", es: "Servicios", en: "Services" },
  { href: "/projects", es: "Proyectos", en: "Projects" },
  { href: "/cv", es: "Currículum", en: "CV" },
  { href: "/contact", es: "Contacto", en: "Contact" },
];

export default function Navbar({ locale }) {
  const pathname = usePathname();
  const basePath = locale === "en" ? (pathname.replace(/^\/en(?=\/|$)/, "") || "/") : pathname;
  return (
    <nav lang={locale} aria-label={locale === "en" ? "Main navigation" : "Navegación principal"} className="flex w-full flex-wrap items-center justify-center gap-1 border-b border-gray-300 px-3 py-4 dark:border-gray-700 sm:gap-4">
      {links.map(({ href, es, en }) => (
        <Link key={href} href={localizedPath(locale, href)} aria-current={basePath === href ? "page" : undefined}
          className={`rounded px-3 py-2 transition hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-offset-2 dark:hover:bg-gray-800 sm:px-4 ${basePath === href ? "font-bold underline" : ""}`}>
          {locale === "en" ? en : es}
        </Link>
      ))}
      <div role="group" aria-label={locale === "en" ? "Language" : "Idioma"} className="flex items-center gap-1 rounded-lg border border-slate-300 p-1 dark:border-slate-600">
        {["es", "en"].map((language) => (
          <Link key={language} href={localizedPath(language, basePath)} hrefLang={language} lang={language}
            aria-label={language === "es" ? "Español" : "English"}
            aria-current={locale === language ? "true" : undefined}
            className={`rounded px-2 py-1 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 ${locale === language ? "bg-[#0B4E90] text-white" : "hover:bg-gray-200 dark:hover:bg-gray-800"}`}>
            {language.toUpperCase()}
          </Link>
        ))}
      </div>
    </nav>
  );
}
