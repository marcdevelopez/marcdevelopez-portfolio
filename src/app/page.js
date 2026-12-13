import Link from "next/link";

export const metadata = {
  title: "Marcos García | Desarrollo de software a medida",
  description:
    "Desarrollador de software. Aplicaciones multiplataforma, soluciones tecnológicas a medida y desarrollo orientado a la calidad.",
};

export default function Home() {
  return (
    <main lang="es" className="mx-auto max-w-5xl space-y-14 px-5 py-10 sm:px-8 sm:py-16">
      <section aria-labelledby="home-title" className="rounded-2xl bg-slate-900 px-6 py-12 text-white sm:px-12 sm:py-16">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-300">
          Desarrollador de software
        </p>
        <h1 id="home-title" className="text-4xl font-bold tracking-tight sm:text-6xl">
          Marcos García
        </h1>
        <p className="mt-4 text-xl font-medium leading-snug text-slate-100 sm:text-2xl">
          Software a medida y soluciones tecnológicas
        </p>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
          Desarrollo soluciones tecnológicas orientadas a resolver necesidades
          reales de particulares, profesionales y empresas.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">
            Cuéntame tu proyecto
          </Link>
          <Link href="/projects" className="rounded-lg border border-slate-400 px-5 py-3 font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">
            Ver mis proyectos
          </Link>
        </div>
      </section>

      <section aria-labelledby="about-title" className="space-y-4 leading-relaxed">
        <h2 id="about-title" className="text-2xl font-bold sm:text-3xl">Sobre mí</h2>
        <p>
          Soy Técnico Superior en Desarrollo de Aplicaciones Multiplataforma
          (DAM), con una trayectoria en proyectos de software propios
          documentada desde 2021.
        </p>
        <p>
          Mi experiencia técnica abarca Android con Java y XML, Flutter, Dart,
          Firebase, bases de datos y WordPress. Me interesa crear aplicaciones
          y soluciones adaptadas a las necesidades de cada usuario o empresa.
        </p>
        <p>
          Estoy abierto a estudiar proyectos de particulares, profesionales y
          empresas de diferentes tamaños, valorando el alcance y la viabilidad
          de cada solución.
        </p>
      </section>

      <section aria-labelledby="method-title" className="space-y-4 leading-relaxed">
        <h2 id="method-title" className="text-2xl font-bold sm:text-3xl">
          Mi metodología de desarrollo
        </h2>
        <p>
          Mi compromiso profesional es construir software de calidad, funcional,
          mantenible y preparado para evolucionar.
        </p>
        <p>
          Mi metodología combina el desarrollo dirigido por especificaciones
          (Spec-Driven Development) con los principios de Clean Code, SOLID,
          Clean Architecture y arquitectura hexagonal, aplicándolos de manera
          proporcional a las necesidades de cada proyecto.
        </p>
        <p>
          Trabajo mediante desarrollo incremental, pruebas, revisión de código,
          documentación técnica y control de versiones, integrando herramientas
          de inteligencia artificial como apoyo al proceso de ingeniería.
        </p>
        <p>
          Esta forma de trabajo es fruto de una evolución progresiva. Proyectos
          como Focus Interval ya incorporan parte de estos principios, que
          continúo perfeccionando y consolidando en mis desarrollos actuales y
          futuros.
        </p>
        <p>
          Mi objetivo no es únicamente crear aplicaciones que funcionen, sino
          ofrecer soluciones fiables, comprensibles y mantenibles, que puedan
          evolucionar junto con las necesidades de sus usuarios y clientes.
        </p>
        <p className="font-semibold">
          La calidad, la satisfacción del cliente y la mejora continua son los
          pilares de mi compromiso profesional.
        </p>
      </section>

      <section aria-labelledby="featured-title" className="space-y-4">
        <h2 id="featured-title" className="text-2xl font-bold sm:text-3xl">
          Proyecto destacado
        </h2>
        <article className="space-y-3 rounded-xl border border-slate-300 p-6 dark:border-slate-700">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            Proyecto propio · Desarrollo avanzado · Pendiente de publicación
          </p>
          <h3 className="text-xl font-bold">Focus Interval</h3>
          <p className="leading-relaxed">
            Aplicación multiplataforma de productividad que combina sesiones
            de concentración, organización de tareas y sincronización.
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Flutter · Dart · Firebase · Riverpod
          </p>
          <a
            href="https://github.com/marcdevelopez/focus-interval"
            className="inline-block font-medium text-blue-700 underline underline-offset-4 dark:text-blue-300"
          >
            Consultar repositorio en GitHub
          </a>
        </article>
      </section>
      <section aria-labelledby="contact-title" className="space-y-4 border-t border-slate-300 pt-8 dark:border-slate-700">
        <h2 id="contact-title" className="text-2xl font-bold sm:text-3xl">
          Hablemos de tu proyecto
        </h2>
        <p>Estudiemos cómo el software puede ayudarte a resolver una necesidad real.</p>
        <Link href="/contact" className="inline-block font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-300">
          Contacto
        </Link>
      </section>
    </main>
  );
}
