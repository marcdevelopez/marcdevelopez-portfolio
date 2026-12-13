import Link from "next/link";
import { Mail, Linkedin, Github, ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Contacto profesional | Marcos García",
  description: "Contacta con Marcos García para estudiar proyectos de software a medida, aplicaciones multiplataforma y colaboraciones profesionales.",
};

const profiles = [
  {
    name: "GitHub",
    Icon: Github,
    href: "https://github.com/marcdevelopez",
    handle: "marcdevelopez",
    description: "Consulta mis proyectos de software, repositorios públicos y experimentos técnicos.",
  },
  {
    name: "LinkedIn",
    Icon: Linkedin,
    href: "https://www.linkedin.com/in/marc-garcia-developez",
    handle: "Marcos García",
    description: "Conecta conmigo y conoce mi perfil profesional.",
  },
];

export default function Contact() {
  return (
    <main lang="es" className="mx-auto max-w-5xl space-y-10 px-5 py-10 sm:px-8 sm:py-16">
      <header className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#0B4E90] dark:text-sky-300">
          MarcDevelopez
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#102C50] dark:text-sky-100 sm:text-5xl">
          Hablemos de tu proyecto
        </h1>
        <div className="h-1 w-20 rounded-full bg-linear-to-r from-[#0B4E90] via-[#39B7E3] to-[#ED5A12]" aria-hidden="true" />
        <p className="max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          Si necesitas una aplicación, una solución tecnológica a medida o quieres explorar una colaboración profesional, puedes ponerte en contacto conmigo para estudiar tus necesidades y la viabilidad del proyecto.
        </p>
      </header>

      <section aria-labelledby="email-title" className="space-y-5 rounded-2xl bg-[#102C50] p-6 text-white sm:p-10">
        <div className="flex items-center gap-3">
          <Mail className="shrink-0 text-sky-300" size={28} aria-hidden="true" />
          <h2 id="email-title" className="text-2xl font-bold">Correo profesional</h2>
        </div>
        <a href="mailto:contact@marcdevelopez.com" className="inline-block max-w-full break-all text-lg font-semibold text-sky-200 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300 sm:text-xl">
          contact@marcdevelopez.com
        </a>
        <p className="max-w-2xl leading-relaxed text-slate-200">
          Cuéntame qué problema quieres resolver, qué objetivos tienes y, si ya lo conoces, el alcance que imaginas. Podemos valorar las alternativas antes de definir una propuesta.
        </p>
        <a href="mailto:contact@marcdevelopez.com?subject=Consulta%20profesional" className="inline-flex max-w-full items-center justify-center gap-2 rounded-lg bg-[#0B4E90] px-5 py-3 font-semibold text-white ring-1 ring-sky-300/60 hover:bg-[#165FA7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300">
          <Mail size={18} aria-hidden="true" /> Escribir un correo
        </a>
      </section>

      <section aria-labelledby="profiles-title" className="space-y-4">
        <h2 id="profiles-title" className="text-2xl font-bold text-[#102C50] dark:text-sky-100">Perfiles profesionales</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {profiles.map(({ name, Icon, href, handle, description }) => (
            <article key={name} className="flex flex-col gap-3 rounded-xl border border-slate-300 p-6 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <Icon size={25} className="text-[#0B4E90] dark:text-sky-300" aria-hidden="true" />
                <h3 className="text-xl font-bold">{name}</h3>
              </div>
              <p className="flex-1 leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
              <a href={href} className="inline-flex items-center gap-2 self-start font-semibold text-[#0B4E90] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 dark:text-sky-300">
                {handle} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="more-title" className="space-y-4 border-t border-slate-300 pt-6 dark:border-slate-700">
        <h2 id="more-title" className="text-xl font-bold">Conoce mi trabajo</h2>
        <p className="leading-relaxed">Puedes consultar los servicios que ofrezco, mis proyectos y mi trayectoria de desarrollo de software antes de contactar.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <Link href="/services" className="font-semibold text-[#0B4E90] underline underline-offset-4 dark:text-sky-300">Ver servicios</Link>
          <Link href="/projects" className="font-semibold text-[#0B4E90] underline underline-offset-4 dark:text-sky-300">Ver proyectos</Link>
          <Link href="/cv" className="font-semibold text-[#0B4E90] underline underline-offset-4 dark:text-sky-300">Ver perfil y CV</Link>
        </div>
      </section>
    </main>
  );
}
