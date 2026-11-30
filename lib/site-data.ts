export const projectItems = [
  {
    id: "nova-architecture",
    image: "/assets/projects/project-thumb-01.webp",
    category: "web",
    client: "Nova Tech",
    year: "2025",
    description: "Scalable frontend foundation and design system for a growing product suite.",
  },
  {
    id: "flowly-workspace",
    image: "/assets/projects/project-thumb-02.webp",
    category: "web",
    client: "Flowly",
    year: "2025",
    description: "Collaborative team workspace with real-time task and file management.",
  },
  {
    id: "social-loop",
    image: "/assets/projects/project-thumb-03.webp",
    category: "mobile",
    client: "Loop",
    year: "2025",
    description: "Mobile-first social product built around real customer behavior.",
  },
  {
    id: "streamline-live",
    image: "/assets/projects/project-thumb-04.webp",
    category: "mobile",
    client: "Streamline",
    year: "2024",
    description: "Live streaming app with fast, accessible video playback and chat.",
  },
  {
    id: "courtside-collect",
    image: "/assets/projects/project-thumb-05.webp",
    category: "web",
    client: "Courtside",
    year: "2024",
    description: "E-commerce platform for collectibles with optimized checkout flow.",
  },
  {
    id: "orbit-commerce",
    image: "/assets/projects/project-thumb-06.webp",
    category: "web",
    client: "Orbit",
    year: "2025",
    description: "Headless commerce storefront with performance-first architecture.",
  },
  {
    id: "canvas-studio",
    image: "/assets/projects/project-thumb-07.webp",
    category: "website",
    client: "Canvas",
    year: "2024",
    description: "Brand website and content system for a creative studio.",
  },
  {
    id: "aurum-market",
    image: "/assets/projects/project-thumb-08.webp",
    category: "web",
    client: "Aurum",
    year: "2025",
    description: "Conversion-focused marketplace with clear mobile experience.",
  },
  {
    id: "vision-xr",
    image: "/assets/projects/project-thumb-09.webp",
    category: "website",
    client: "Vision XR",
    year: "2024",
    description: "Immersive XR product showcase website.",
  },
  {
    id: "pulse-mobile",
    image: "/assets/projects/project-thumb-10.webp",
    category: "mobile",
    client: "Pulse",
    year: "2025",
    description: "Health tracking mobile app with calm, approachable interface.",
  },
  {
    id: "securely",
    image: "/assets/projects/project-thumb-11.webp",
    category: "seo",
    client: "Securely",
    year: "2024",
    description: "Security-focused growth site with SEO foundations and analytics.",
  },
] as const;

export type ProjectItem = (typeof projectItems)[number];
export type ProjectId = ProjectItem["id"];

export type ProjectItem = (typeof projectItems)[number];
export type ProjectId = ProjectItem["id"];

export const homeProjectIds: ProjectId[] = [
  "nova-architecture",
  "flowly-workspace",
  "social-loop",
  "streamline-live",
];

export const serviceProjectIds: ProjectId[] = [
  "flowly-workspace",
  "courtside-collect",
  "orbit-commerce",
  "canvas-studio",
  "aurum-market",
  "vision-xr",
];

export const portfolioProjectIds: ProjectId[] = [
  "aurum-market",
  "vision-xr",
  "flowly-workspace",
  "courtside-collect",
  "orbit-commerce",
  "canvas-studio",
  "pulse-mobile",
  "securely",
];

export const featuredItems = [
  {
    id: "product-design",
    image: "/assets/projects/home-featured-01.webp",
  },
  {
    id: "brand-experience",
    image: "/assets/projects/home-featured-02.webp",
  },
  {
    id: "mobile-products",
    image: "/assets/projects/home-featured-03.webp",
  },
  {
    id: "conversion-platforms",
    image: "/assets/projects/home-featured-04.webp",
  },
  {
    id: "digital-systems",
    image: "/assets/projects/home-featured-05.webp",
  },
  {
    id: "growth-websites",
    image: "/assets/projects/home-featured-06.webp",
  },
] as const;

export const teamMembers = [
  {
    id: "sarah",
    image: "/assets/people/team-sarah-kim.webp",
  },
  {
    id: "david",
    image: "/assets/people/team-david-chen.webp",
  },
  {
    id: "maya",
    image: "/assets/people/team-maya-patel.webp",
  },
  {
    id: "alex",
    image: "/assets/people/team-alex-rivera.webp",
  },
] as const;

export const testimonialItems = Array.from({ length: 9 }, (_, index) => ({
  id: `testimonial-${index + 1}`,
  image: `/assets/people/testimonial-avatar-${String(index + 1).padStart(2, "0")}.webp`,
}));

export const portfolioCategories = [
  "all",
  "web",
  "mobile",
  "website",
  "seo",
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number];

export function getProject(id: string) {
  return projectItems.find((item) => item.id === id);
}

export function selectProjects(ids: ProjectId[]) {
  return ids.map((id) => {
    const project = projectItems.find((item) => item.id === id);

    if (!project) {
      throw new Error(`Unknown project: ${id}`);
    }

    return project;
  });
}
