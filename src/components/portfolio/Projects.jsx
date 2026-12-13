import { translate, localizedPath } from "@/lib/portfolio-i18n";
import Link from "next/link";

const personalProjects = [
  {
    name: "MiAforoBus",
    status: "Prototipo · 2021 · No finalizado",
    description: "Aplicación Android para el recuento manual de viajeros y avisos cuando se alcanza un nivel crítico de ocupación. Una primera aproximación a las soluciones de movilidad.",
    technologies: ["Java", "Android"],
    repository: "aforo-bus",
  },
  {
    name: "La Comida del Canco",
    status: "Proyecto propio · Desde 2021",
    description: "Aplicación para organizar comidas con una interfaz sencilla, pensada para personas mayores o poco familiarizadas con los dispositivos móviles. Versión Android original en Java; migración gradual a Flutter iniciada en 2026.",
    technologies: ["Java", "Android", "Flutter (migración)"],
    repository: "la-comida-del-canco",
  },
  {
    name: "Muévete Papá",
    status: "Proyecto personal",
    description: "Aplicación que guía rutinas de ejercicios y estiramientos mediante temporizadores, instrucciones por voz y seguimiento de las actividades diarias.",
    technologies: ["Flutter", "Dart"],
    repository: "muevete-papa",
  },
];

const experiments = [
  {
    name: "Flutter & Dart Labs",
    status: "Aprendizaje y documentación",
    description: "Ejercicios prácticos, ejemplos y notas técnicas organizados por módulos para consolidar conocimientos de Flutter y Dart.",
    technologies: ["Flutter", "Dart"],
    repository: "flutter-dart-labs",
  },
  {
    name: "Flutter Map Experiments",
    status: "Experimento técnico",
    description: "Práctica de integración de mapas, geolocalización y trazado de rutas mediante coordenadas y servicios externos.",
    technologies: ["Flutter", "flutter_map", "Geolocalización", "HTTP"],
    repository: "flutter_map_experiments",
  },
];

function RepositoryLink({ repository, name, locale }) {
  return (
    <a href={`https://github.com/marcdevelopez/${repository}`}
      className="inline-block font-medium text-blue-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 dark:text-blue-300"
      aria-label={locale === "en" ? `View ${name} on GitHub` : `Consultar ${name} en GitHub`}>{translate(locale, "Consultar repositorio")}</a>
  );
}

function Technologies({ items, locale }) {
  return (
    <ul aria-label={translate(locale, "Tecnologías")} className="flex flex-wrap gap-2 text-sm text-slate-700 dark:text-slate-200">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-slate-100 px-3 py-1 dark:bg-slate-800">{translate(locale, item)}</li>
      ))}
    </ul>
  );
}

function ProjectCard({ project, locale }) {
  return (
    <article className="flex flex-col gap-3 rounded-xl border border-slate-300 p-6 dark:border-slate-700">
      <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{translate(locale, project.status)}</p>
      <h3 className="text-xl font-bold">{project.name}</h3>
      <p className="flex-1 leading-relaxed">{translate(locale, project.description)}</p>
      <Technologies locale={locale} items={project.technologies} />
      <RepositoryLink locale={locale} repository={project.repository} name={project.name} />
    </article>
  );
}

export default function ProjectsPage({ locale = "es" }) {
  return (
    <main lang={locale} className="mx-auto max-w-5xl space-y-12 px-5 py-10 sm:px-8 sm:py-16">
      <header className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{translate(locale, "Proyectos de software")}</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">{translate(locale, "Una selección de proyectos propios documentados desde 2021, que muestran mi evolución técnica y mi interés por resolver necesidades reales mediante software.")}</p>
      </header>

      <section aria-labelledby="featured-project" className="space-y-4">
        <h2 id="featured-project" className="text-2xl font-bold sm:text-3xl">{translate(locale, "Proyecto destacado")}</h2>
        <article className="space-y-5 rounded-2xl border border-slate-300 p-6 dark:border-slate-700 sm:p-10">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">{translate(locale, "Desarrollo avanzado · Pendiente de publicación")}</p>
          <h3 className="text-3xl font-bold">Focus Interval</h3>
          <p className="text-lg leading-relaxed">{translate(locale, "Aplicación multiplataforma de productividad que combina sesiones de concentración mediante la técnica Pomodoro, organización de tareas, planificación y sincronización entre dispositivos compatibles.")}</p>
          <p className="leading-relaxed">{translate(locale, "El proyecto incorpora una arquitectura MVVM, gestión de estado con Riverpod y servicios de autenticación y almacenamiento mediante Firebase. Su desarrollo ha evolucionado progresivamente hacia un flujo dirigido por especificaciones, con pruebas y revisión técnica.")}</p>
          <Technologies locale={locale} items={["Flutter", "Dart", "Firebase Auth", "Firestore", "Riverpod", "MVVM"]} />
          <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-700">
            <h4 className="font-semibold">{translate(locale, "Plataformas objetivo")}</h4>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{translate(locale, "Android, iOS, Windows, macOS, Linux y web. Linux funciona en modo local, sin sincronización con Firebase. La disponibilidad comercial todavía está pendiente.")}</p>
          </div>
          <RepositoryLink locale={locale} repository="focus-interval" name="Focus Interval" />
        </article>
      </section>

      <section aria-labelledby="personal-projects" className="space-y-4">
        <h2 id="personal-projects" className="text-2xl font-bold sm:text-3xl">{translate(locale, "Otros proyectos propios")}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {personalProjects.map((project) => <ProjectCard locale={locale} key={project.repository} project={project} />)}
        </div>
      </section>

      <section aria-labelledby="previous-projects" className="space-y-4">
        <h2 id="previous-projects" className="text-2xl font-bold sm:text-3xl">{translate(locale, "Proyectos anteriores")}</h2>
        <ProjectCard locale={locale} project={{
          name: "ShuttleBiz",
          status: "Diseño y planificación · En pausa",
          description: "Propuesta de aplicación colaborativa para coordinar viajes compartidos. Trabajo de definición de requisitos, diseño de interfaces y estudio de viabilidad. Las reservas, el chat y la ubicación en tiempo real forman parte del planteamiento del proyecto, no de un servicio publicado.",
          technologies: ["Flutter", "Firebase (planteamiento)"],
          repository: "shuttlebiz",
        }} />
        <Link href={localizedPath(locale, "/shuttlebiz-license")} className="text-sm font-medium text-blue-700 underline underline-offset-4 dark:text-blue-300">{translate(locale, "Licencia y términos de colaboración de ShuttleBiz")}</Link>
      </section>

      <section aria-labelledby="experiments" className="space-y-4">
        <h2 id="experiments" className="text-2xl font-bold sm:text-3xl">{translate(locale, "Aprendizaje y experimentación técnica")}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {experiments.map((project) => <ProjectCard locale={locale} key={project.repository} project={project} />)}
        </div>
      </section>

      <section aria-labelledby="project-contact" className="space-y-4 rounded-2xl bg-slate-900 p-6 text-white sm:p-10">
        <h2 id="project-contact" className="text-2xl font-bold">{translate(locale, "¿Tienes una necesidad tecnológica?")}</h2>
        <p className="leading-relaxed text-slate-200">{translate(locale, "Podemos estudiar el alcance y la viabilidad de una solución adaptada a tu proyecto.")}</p>
        <Link href={localizedPath(locale, "/contact")} className="inline-block rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">{translate(locale, "Cuéntame tu proyecto")}</Link>
      </section>
    </main>
  );
}
