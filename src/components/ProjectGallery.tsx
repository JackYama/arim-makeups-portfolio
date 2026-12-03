"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/data/projects";

type ProjectGalleryProps = {
  projects: Project[];
};

export default function ProjectGallery({ projects }: ProjectGalleryProps) {
  const [selectedTag, setSelectedTag] = useState("Todos");
  const tags = ["Todos", ...new Set(projects.flatMap((project) => project.tags))];
  const filteredProjects =
    selectedTag === "Todos"
      ? projects
      : projects.filter((project) => project.tags.includes(selectedTag));

  return (
    <>
      <nav
        aria-label="Filtrar trabajos por categoría"
        className="mb-8 flex flex-wrap gap-2"
      >
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            aria-pressed={selectedTag === tag}
            onClick={() => setSelectedTag(tag)}
            className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
              selectedTag === tag
                ? "border-wine bg-wine text-white"
                : "border-line text-muted hover:border-wine hover:text-wine"
            }`}
          >
            {tag}
          </button>
        ))}
      </nav>

      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <article key={project.slug}>
            <Link
              href={`/trabajos/${project.slug}`}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-rose/30">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-wine">
                  {project.category}
                </span>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-2xl text-ink">
                  {project.title}
                </h3>
                <span className="text-xs text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-2 max-w-md text-sm leading-6 text-muted">
                {project.description}
              </p>
              <span className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-wine">
                Ver proyecto <span aria-hidden="true">↗</span>
              </span>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
