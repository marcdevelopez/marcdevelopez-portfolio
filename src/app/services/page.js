import Link from "next/link";

export const metadata = {
  title: "Servicios tecnológicos | Marcos García",
  description: "Software a medida, aplicaciones multiplataforma, movilidad, digitalización de procesos, prototipos y mejoras WordPress.",
};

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

export default function ServicesPage() {
  return (
    <main lang="es" className="mx-auto max-w-5xl space-y-10 px-5 py-10 sm:px-8 sm:py-16">
      <header className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Servicios tecnológicos</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          Soluciones para particulares, profesionales y empresas. Cada proyecto comienza por comprender la necesidad real, valorar su viabilidad y definir un alcance adecuado.
        </p>
      </header>

      <section aria-label="Áreas de servicio" className="grid gap-4 sm:grid-cols-2">
        {services.map(({ title, description }) => (
          <article key={title} className="space-y-3 rounded-xl border border-slate-300 p-6 dark:border-slate-700">
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="leading-relaxed">{description}</p>
          </article>
        ))}
      </section>

      <section aria-labelledby="process-title" className="space-y-4 rounded-2xl bg-slate-900 p-6 text-white sm:p-10">
        <h2 id="process-title" className="text-2xl font-bold">Cómo planteo cada proyecto</h2>
        <p className="max-w-3xl leading-relaxed text-slate-200">
          Analizo los requisitos, defino objetivos verificables y propongo una solución proporcionada. El desarrollo incremental, las pruebas y la documentación ayudan a construir software mantenible y preparado para evolucionar.
        </p>
        <p className="max-w-3xl leading-relaxed text-slate-200">
          El alcance, las condiciones y la viabilidad se estudian individualmente antes de asumir compromisos.
        </p>
        <Link href="/contact" className="inline-block rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">
          Cuéntame tu proyecto
        </Link>
      </section>
    </main>
  );
}
