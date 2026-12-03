export type Project = {
  slug: string;
  image: string;
  alt: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: "novia-espectral",
    image: "/images/projects/ghost-bride.webp",
    alt: "Retrato de una caracterización de novia espectral con velo y maquillaje oscuro",
    title: "La novia espectral",
    description: "Velo y maquillaje oscuro para crear una presencia de otro mundo.",
    category: "Maquillaje · Fantasía",
    tags: ["Maquillaje"],
  },
  {
    slug: "protesis-modelado",
    image: "/images/projects/kitsune-cosplay.webp",
    alt: "Personaje de cosplay con prótesis de máscara blanca, orejas puntiagudas y kimono rojo",
    title: "Prótesis y modelado",
    description: "Una máscara moldeada y detalles de fantasía transforman el rostro.",
    category: "Prótesis · Modelado",
    tags: ["Caracterización"],
  },
  {
    slug: "heridas-escena",
    image: "/images/projects/fx-wounds.webp",
    alt: "Detalle de maquillaje de heridas con sangre en una camiseta blanca",
    title: "Heridas de escena",
    description: "Sangre y textura para recrear una herida de aspecto reciente.",
    category: "FX",
    tags: ["FX"],
  },
  {
    slug: "maquillaje-heridas",
    image: "/images/projects/battle-scars.webp",
    alt: "Retrato de personaje con una cicatriz y maquillaje de batalla",
    title: "Maquillaje de heridas",
    description: "Una cicatriz y tonos rojizos completan la caracterización.",
    category: "FX · Heridas",
    tags: ["FX"],
  },
  {
    slug: "raices-ceniza",
    image: "/images/projects/forest-creature.webp",
    alt: "Caracterización de criatura con piel gris y musgo verde",
    title: "Raíces y ceniza",
    description: "Piel mineral y musgo se unen en una criatura inspirada en la naturaleza.",
    category: "Fantasía",
    tags: ["Caracterización"],
  },
  {
    slug: "color-primer-plano",
    image: "/images/projects/editorial-color.webp",
    alt: "Maquillaje editorial con sombras azules y rojas",
    title: "Color en primer plano",
    description: "Contraste azul y rojizo en una propuesta de maquillaje editorial.",
    category: "Maquillaje",
    tags: ["Maquillaje"],
  },
];
