import { translate, localizedPath } from "@/lib/portfolio-i18n";
import Link from "next/link";

const services = [
  {
    title: "Software a medida",
    description: "Diseño y desarrollo de soluciones adaptadas a tus necesidades, desde herramientas para particulares hasta aplicaciones para procesos empresariales.",
  },
  {
    title: "Aplicaciones multiplataforma",
    description: "Aplicaciones para móvil, escritorio o web según los requisitos y la viabilidad técnica de cada proyecto.",
  },
  {
    title: "Transporte y movilidad",
    description: "Soluciones tecnológicas para planificación de desplazamientos, reservas, coordinación de servicios y digitalización de procesos de movilidad, aplicando mi conocimiento del sector.",
  },
  {
    title: "Digitalización de procesos",
    description: "Herramientas para simplificar tareas repetitivas, organizar información y mejorar los flujos de trabajo.",
  },
  {
    title: "Prototipos y MVP",
    description: "Validación de ideas mediante prototipos y primeras versiones funcionales con objetivos y criterios de aceptación definidos.",
  },
  {
    title: "Análisis de necesidades",
    description: "Estudio de requisitos, alternativas técnicas, alcance y viabilidad antes de iniciar una implementación.",
  },
  {
    title: "Mantenimiento y mejoras WordPress",
    description: "Colaboración en la gestión y mejora de sitios WordPress existentes, valorando previamente las necesidades y el alcance técnico.",
  },
];

export default function ServicesPage({ locale = "es" }) {
  return (
    <main lang={locale} className="mx-auto max-w-5xl space-y-10 px-5 py-10 sm:px-8 sm:py-16">
      <header className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{translate(locale, "Servicios tecnológicos")}</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">{translate(locale, "Soluciones para particulares, profesionales y empresas. Cada proyecto comienza por comprender la necesidad real, valorar su viabilidad y definir un alcance adecuado.")}</p>
      </header>

      <section aria-label={translate(locale, "Áreas de servicio")} className="grid gap-4 sm:grid-cols-2">
        {services.map(({ title, description }) => (
          <article key={title} className="space-y-3 rounded-xl border border-slate-300 p-6 dark:border-slate-700">
            <h2 className="text-xl font-bold">{translate(locale, title)}</h2>
            <p className="leading-relaxed">{translate(locale, description)}</p>
          </article>
        ))}
      </section>

      <section aria-labelledby="process-title" className="space-y-4 rounded-2xl bg-slate-900 p-6 text-white sm:p-10">
        <h2 id="process-title" className="text-2xl font-bold">{translate(locale, "Cómo planteo cada proyecto")}</h2>
        <p className="max-w-3xl leading-relaxed text-slate-200">{translate(locale, "Analizo los requisitos, defino objetivos verificables y propongo una solución proporcionada. El desarrollo incremental, las pruebas y la documentación ayudan a construir software mantenible y preparado para evolucionar.")}</p>
        <p className="max-w-3xl leading-relaxed text-slate-200">{translate(locale, "El alcance, las condiciones y la viabilidad se estudian individualmente antes de asumir compromisos.")}</p>
        <Link href={localizedPath(locale, "/contact")} className="inline-block rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">{translate(locale, "Cuéntame tu proyecto")}</Link>
      </section>
    </main>
  );
}
