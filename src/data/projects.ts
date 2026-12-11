export type ProjectSlug =
  | "bourn-hall"
  | "real-estate-community-app"
  | "dx-symposium"
  | "nest-e-portal"
  | "etihad-po-management"
  | "talent-hub";

export interface ProjectItem {
  slug: ProjectSlug;
  figmaNodeId: string;
  featuredOnHome: boolean;
  coverImage: string;
  overlayImage?: string;
  backingColor?: string;
  accentColor: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "bourn-hall",
    figmaNodeId: "557:28502",
    featuredOnHome: true,
    coverImage: "/assets/projects/bourn-hall-bg.png",
    overlayImage: "/assets/projects/bourn-hall-laptop.png",
    backingColor: "#292C6B",
    accentColor: "#292C6B",
  },
  {
    slug: "real-estate-community-app",
    figmaNodeId: "404:1276",
    featuredOnHome: true,
    coverImage: "/assets/projects/real-estate-app.png",
    accentColor: "#0D0D0D",
  },
  {
    slug: "dx-symposium",
    figmaNodeId: "470:6997",
    featuredOnHome: true,
    coverImage: "/assets/projects/dx-symposium.png",
    backingColor: "#292C6B",
    accentColor: "#292C6B",
  },
  {
    slug: "nest-e-portal",
    figmaNodeId: "470:8030",
    featuredOnHome: true,
    coverImage: "/assets/projects/nest-e-portal.png",
    accentColor: "#0F233C",
  },
  {
    slug: "etihad-po-management",
    figmaNodeId: "417:8712",
    featuredOnHome: false,
    coverImage: "/assets/projects/etihad-po.png",
    accentColor: "#B08747",
  },
  {
    slug: "talent-hub",
    figmaNodeId: "484:479",
    featuredOnHome: false,
    coverImage: "/assets/projects/talent-hub.png",
    accentColor: "#0D0D0D",
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featuredOnHome);

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: ProjectSlug): ProjectItem {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(index + 1) % PROJECTS.length];
}
