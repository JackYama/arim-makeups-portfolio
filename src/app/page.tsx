import PhotoCarousel from "@/components/PhotoCarousel";
import ProjectGallery from "@/components/ProjectGallery";
import { projects } from "@/data/projects";
import { contactEmail, instagramUrl } from "@/data/site";

export default function Home() {
  return (
    <main>
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <a
          href="#inicio"
          className="text-sm font-bold tracking-[0.18em] text-ink"
          aria-label="Arim Makeups, inicio"
        >
          ARIM <span className="text-wine">MAKEUPS</span>
        </a>
        <nav className="flex items-center gap-6 text-sm md:gap-10">
          <a className="transition-colors hover:text-wine" href="#trabajos">
            Trabajos
          </a>
          <a
            className="rounded-full border border-ink px-4 py-2 transition-colors hover:bg-ink hover:text-paper"
            href="#contacto"
          >
            Contacto
          </a>
        </nav>
      </header>

      <section
        id="inicio"
        className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-10 md:grid-cols-[0.9fr_1.1fr] md:px-10 md:pb-28 md:pt-14"
      >
        <div className="relative z-10">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-wine">
            <span className="h-px w-8 bg-wine" />
            Maquillaje · Cosplay · FX
          </p>
          <h1 className="max-w-xl text-6xl font-semibold leading-[0.94] tracking-[-0.06em] text-ink sm:text-7xl lg:text-8xl">
            Crear
            <br />
            <span className="font-serif font-normal italic text-wine">
              otros mundos.
            </span>
          </h1>
          <p className="mt-7 max-w-md text-base leading-7 text-muted md:text-lg">
            Caracterización para dar vida a personajes que no pasan
            desapercibidos.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href="#trabajos"
              className="rounded-full bg-wine px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-wine-dark"
            >
              Explorar trabajos <span aria-hidden="true">↘</span>
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium underline decoration-rose underline-offset-4 transition-colors hover:text-wine"
            >
              Instagram ↗
            </a>
          </div>
          <p className="mt-14 text-xs uppercase tracking-[0.2em] text-muted">
            Proyectos hechos para transformarse
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -right-3 -top-3 h-full w-full rounded-[48%_48%_1rem_1rem] border border-wine/30 md:-right-5 md:-top-5" />
          <PhotoCarousel projects={projects} />
          <span className="absolute -bottom-5 -left-5 grid h-20 w-20 place-items-center rounded-full bg-gold text-center text-[10px] font-semibold uppercase leading-4 tracking-[0.12em] text-ink shadow-lg md:-left-9">
            Arte
            <br />
            &amp; FX
          </span>
        </div>
      </section>

      <div className="border-y border-line bg-paper">
        <p className="mx-auto max-w-7xl px-6 py-4 text-center text-[10px] font-semibold uppercase tracking-[0.24em] text-wine md:px-10 md:text-xs">
          Fantasía <span className="px-3 text-gold">✳</span> Efectos
          especiales <span className="px-3 text-gold">✳</span> Maquillaje
          creativo <span className="px-3 text-gold">✳</span> Cosplay
        </p>
      </div>

      <section
        id="trabajos"
        className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28"
      >
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-wine">
              01 / Portafolio
            </p>
            <h2 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
              Personajes, texturas
              <br className="hidden sm:block" /> y transformaciones.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-muted">
            Una selección de trabajos de maquillaje, caracterización y efectos
            especiales.
          </p>
        </div>

        <ProjectGallery projects={projects} />
      </section>

      <section id="contacto" className="bg-wine-dark text-paper">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 md:flex-row md:items-end md:justify-between md:px-10 md:py-20">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-rose">
              02 / Hablemos
            </p>
            <h2 className="max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
              ¿Tienes un personaje
              <br className="hidden sm:block" /> esperando cobrar vida?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex w-fit items-center gap-3 rounded-full bg-paper px-6 py-3 text-sm font-semibold text-wine-dark transition-colors hover:bg-rose"
            >
              Enviar un email <span aria-hidden="true">↗</span>
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-3 rounded-full border border-paper/50 px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-paper/10"
            >
              Instagram <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between md:px-10">
        <p>ARIM MAKEUPS</p>
        <p>Maquillaje, caracterización y FX</p>
      </footer>
    </main>
  );
}
