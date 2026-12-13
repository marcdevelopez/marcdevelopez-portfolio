import ReactMarkdown from "react-markdown";
import cv from "./cv-content.json";

export const metadata = {
  title: "Currículum | Marcos García",
  description: "Currículum de desarrollo de software, experiencia, proyectos, competencias técnicas y formación de Marcos García.",
};

const downloads = [
  { href: "/cv/Marcos_Garcia_CV_ES.pdf", label: "Descargar CV en español (PDF)" },
  { href: "/cv/Marcos_Garcia_CV_EN.pdf", label: "Descargar CV en inglés (PDF)" },
];

export default function CurriculumPage() {
  return (
    <main lang="es" className="mx-auto max-w-5xl space-y-8 px-5 py-10 sm:px-8 sm:py-16">
      <header className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Currículum</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          Perfil profesional, experiencia y formación en desarrollo de software.
        </p>
        <div className="flex flex-wrap gap-3">
          {downloads.map(({ href, label }) => (
            <a key={href} href={href} download className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500">
              {label}
            </a>
          ))}
        </div>
      </header>
      <article aria-label="Currículum de desarrollo de software" className="space-y-4 rounded-xl border border-slate-300 p-5 leading-relaxed dark:border-slate-700 sm:p-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mt-8 [&_h3]:border-t [&_h3]:border-slate-200 [&_h3]:pt-5 [&_h3]:text-xl [&_h3]:font-bold dark:[&_h3]:border-slate-700 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_a]:font-medium [&_a]:text-blue-700 [&_a]:underline [&_a]:underline-offset-4 dark:[&_a]:text-blue-300">
        <ReactMarkdown components={{
          h1: ({ children }) => <h2>{children}</h2>,
          h2: ({ children }) => <h3>{children}</h3>,
        }}>{cv.es}</ReactMarkdown>
      </article>
    </main>
  );
}
