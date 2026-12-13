import Image from "next/image";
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
      <header className="space-y-4 border-b-2 border-[#39B7E3] pb-6">
        <Image src="/brand/marcdevelopez-wordmark.png" alt="MarcDevelopez" width={828} height={440} className="h-auto w-44 rounded-lg bg-white p-2 sm:w-52" priority />
        <h1 className="border-l-4 border-[#ED5A12] pl-3 text-4xl font-bold tracking-tight text-[#102C50] dark:text-sky-200 sm:text-5xl">Currículum</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          Perfil profesional, experiencia y formación en desarrollo de software.
        </p>
        <div className="flex flex-wrap gap-3">
          {downloads.map(({ href, label }) => (
            <a key={href} href={href} download className="rounded-lg bg-[#0B4E90] px-5 py-3 font-semibold text-white hover:bg-[#102C50] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500">
              {label}
            </a>
          ))}
        </div>
      </header>
      <article aria-label="Currículum de desarrollo de software" className="space-y-4 rounded-xl border border-slate-300 p-5 leading-relaxed dark:border-slate-700 sm:p-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#102C50] dark:[&_h2]:text-sky-200 [&_h3]:mt-8 [&_h3]:border-t [&_h3]:border-[#39B7E3] [&_h3]:pt-5 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#0B4E90] dark:[&_h3]:text-sky-300 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_li]:marker:text-[#ED5A12] [&_a]:font-medium [&_a]:text-[#0B4E90] [&_a]:underline [&_a]:underline-offset-4 dark:[&_a]:text-blue-300">
        <ReactMarkdown components={{
          h1: ({ children }) => <h2>{children}</h2>,
          h2: ({ children }) => <h3>{children}</h3>,
        }}>{cv.es}</ReactMarkdown>
      </article>
    </main>
  );
}
