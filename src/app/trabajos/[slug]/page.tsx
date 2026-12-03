import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { contactEmail } from "@/data/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Trabajo no encontrado | Arim Makeups" };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | Arim Makeups`,
      description: project.description,
      images: [project.image],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <Link
          href="/"
          className="text-sm font-bold tracking-[0.18em] text-ink"
        >
          ARIM <span className="text-wine">MAKEUPS</span>
        </Link>
        <a
          href={`mailto:${contactEmail}`}
          className="text-sm underline decoration-rose underline-offset-4 hover:text-wine"
        >
          Contacto
        </a>
      </header>

      <article className="mx-auto max-w-7xl px-6 pb-20 pt-8 md:px-10 md:pb-28">
        <Link
          href="/#trabajos"
          className="text-sm text-muted transition-colors hover:text-wine"
        >
          ← Volver al portafolio
        </Link>

        <div className="mt-8 grid items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-wine">
              {project.category}
            </p>
            <h1 className="font-serif text-5xl leading-tight text-ink sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-muted">
              {project.description}
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="mt-8 inline-flex rounded-full bg-wine px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-wine-dark"
            >
              Consultar sobre un proyecto
            </a>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-rose/30">
            <Image
              src={project.image}
              alt={project.alt}
              fill
              sizes="(max-width: 768px) 90vw, 55vw"
              className="object-cover"
            />
          </div>
        </div>
      </article>
    </main>
  );
}
