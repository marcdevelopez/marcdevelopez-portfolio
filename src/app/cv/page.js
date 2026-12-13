import Image from "next/image";
import ReactMarkdown from "react-markdown";
import cv from "./cv-content.json";

export const metadata = {
  title: "Marcos García | Desarrollador de software",
  description: "Currículum de desarrollo de software, experiencia, proyectos, competencias técnicas y formación de Marcos García.",
};

const downloads = [
  { href: "/cv/Marcos_Garcia_CV_ES.pdf", label: "Descargar CV en español (PDF)" },
  { href: "/cv/Marcos_Garcia_CV_EN.pdf", label: "Descargar CV en inglés (PDF)" },
];

// Render the approved identity and body separately, without duplicating text.
const sectionStart = cv.es.indexOf("\n## ");
const identity = cv.es.slice(0, sectionStart);
const experience = cv.es.slice(sectionStart).trimStart();
const linksStart = identity.trimEnd().lastIndexOf("\n\n");
const personalDetails = identity.slice(0, linksStart);
const professionalLinks = identity.slice(linksStart).trim();

export default function CurriculumPage() {
  return (
    <main lang="es" className="mx-auto max-w-5xl space-y-8 px-5 py-10 sm:px-8 sm:py-16">
      <header className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm dark:border-[#0a0a0a] dark:shadow-none">
        <div className="flex flex-col items-center gap-5 bg-[#fefefe] px-5 pb-2 pt-7 text-center text-[#102C50] sm:px-10 sm:pt-10">
          <Image
            src="/brand/marcdevelopez-wordmark.png"
            alt="MarcDevelopez"
            width={828}
            height={440}
            className="h-auto w-52 max-w-full sm:w-64"
            priority
          />
          <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#0B4E90] via-[#39B7E3] to-[#ED5A12]" aria-hidden="true" />
          <div className="w-full space-y-3 break-words [&_h1]:text-4xl [&_h1]:font-bold [&_h1]:tracking-tight sm:[&_h1]:text-5xl [&_p]:leading-relaxed [&_strong]:text-lg [&_strong]:font-semibold [&_a]:font-medium [&_a]:text-[#0B4E90] [&_a]:underline [&_a]:underline-offset-4">
            <ReactMarkdown>{personalDetails}</ReactMarkdown>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6 bg-[linear-gradient(180deg,#fefefe_0%,#edf6fc_45%,#ffffff_100%)] px-5 pb-12 pt-4 text-center text-[#102C50] sm:px-10 dark:bg-[linear-gradient(180deg,#fefefe_0%,#e6f0f7_24%,#9fb5c8_48%,#475b70_72%,#0a0a0a_100%)]">
          <div className="w-full break-words leading-relaxed [&_a]:font-medium [&_a]:text-[#0B4E90] [&_a]:underline [&_a]:underline-offset-4">
            <ReactMarkdown>{professionalLinks}</ReactMarkdown>
          </div>
          <div className="flex w-full flex-wrap justify-center gap-3">
            {downloads.map(({ href, label }) => (
              <a key={href} href={href} download className="w-full rounded-lg border border-[#0B4E90] bg-[#0B4E90] px-5 py-3 font-semibold text-white hover:bg-[#102C50] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B4E90] dark:border-sky-300/50 dark:focus-visible:outline-sky-300 sm:w-auto">
                {label}
              </a>
            ))}
          </div>
        </div>
      </header>
      <article aria-label="Experiencia y formación en desarrollo de software" className="space-y-4 rounded-xl border border-slate-300 p-5 leading-relaxed dark:border-slate-700 sm:p-8 [&_h2]:mt-8 [&_h2]:border-b [&_h2]:border-[#39B7E3] [&_h2]:pb-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#0B4E90] [&_h2:first-child]:mt-0 dark:[&_h2]:text-sky-300 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_li]:marker:text-[#ED5A12] [&_a]:font-medium [&_a]:text-[#0B4E90] [&_a]:underline [&_a]:underline-offset-4 dark:[&_a]:text-blue-300">
        <ReactMarkdown>{experience}</ReactMarkdown>
      </article>
    </main>
  );
}
