"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { Project } from "@/data/projects";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const mediaQuery = window.matchMedia(reducedMotionQuery);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getMotionPreference() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function getServerMotionPreference() {
  return false;
}

type PhotoCarouselProps = {
  projects: Project[];
};

export default function PhotoCarousel({ projects }: PhotoCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userWantsPlay, setUserWantsPlay] = useState<boolean | null>(null);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    getServerMotionPreference,
  );
  const isPlaying = userWantsPlay ?? !prefersReducedMotion;
  const activeProject = projects[activeIndex];

  useEffect(() => {
    if (!isPlaying || projects.length < 2) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % projects.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPlaying, projects.length]);

  function showProject(index: number) {
    setActiveIndex((index + projects.length) % projects.length);
  }

  if (!activeProject) {
    return null;
  }

  return (
    <div
      className="relative aspect-[4/5] overflow-hidden rounded-[48%_48%_1rem_1rem] bg-rose"
      role="region"
      aria-label="Galería destacada"
      aria-roledescription="carrusel"
    >
      <Image
        key={activeProject.image}
        src={activeProject.image}
        alt={activeProject.alt}
        fill
        preload={activeIndex === 0}
        sizes="(max-width: 768px) 90vw, 48vw"
        className="carousel-image-in object-cover object-[center_38%]"
      />
      <div className="absolute right-4 top-5 flex gap-1.5">
        {projects.map((project, index) => (
          <button
            key={project.image}
            type="button"
            aria-label={`Mostrar foto ${index + 1}: ${project.title}`}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => showProject(index)}
            className={`h-1.5 rounded-full transition-all ${
              index === activeIndex ? "w-7 bg-white" : "w-3 bg-white/55"
            }`}
          />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-5 pb-5 pt-20 text-white sm:px-6 sm:pb-6">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.18em] text-white/75 sm:text-xs">
            {activeProject.category}
          </p>
          <p
            key={activeProject.title}
            className="mt-1 truncate font-serif text-2xl italic sm:text-3xl"
            aria-live="off"
          >
            {activeProject.title}
          </p>
          <p className="mt-2 text-[10px] tracking-[0.12em] text-white/75">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => showProject(activeIndex - 1)}
            aria-label="Foto anterior"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/60 text-lg transition-colors hover:bg-white hover:text-ink"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            onClick={() => showProject(activeIndex + 1)}
            aria-label="Foto siguiente"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/60 text-lg transition-colors hover:bg-white hover:text-ink"
          >
            <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            onClick={() => setUserWantsPlay(!isPlaying)}
            aria-label={
              isPlaying
                ? "Pausar cambio automático"
                : "Reanudar cambio automático"
            }
            className="grid h-9 w-9 place-items-center rounded-full border border-white/60 text-xs transition-colors hover:bg-white hover:text-ink"
          >
            <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
