"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function License({ locale }) {
  const [content, setContent] = useState("");
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    fetch("/docs/license.md")
      .then((response) => {
        if (!response.ok) throw new Error("License unavailable");
        return response.text();
      })
      .then(setContent)
      .catch(() => setFailed(true));
  }, []);
  return (
    <main lang={locale} className="p-8 sm:px-10 lg:px-20 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center">{locale === "en" ? "ShuttleBiz License" : "Licencia de ShuttleBiz"}</h1>
      {locale === "es" && <p className="mb-6 text-slate-600 dark:text-slate-300">Documento original en inglés, conservado sin modificaciones.</p>}
      {failed ? <p role="alert">{locale === "en" ? "The license could not be loaded." : "No se pudo cargar la licencia."}</p> : content ? (
        <article lang="en" className="prose prose-lg dark:prose-invert max-w-none leading-relaxed">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
        </article>
      ) : <p role="status">{locale === "en" ? "Loading license…" : "Cargando licencia…"}</p>}
    </main>
  );
}
