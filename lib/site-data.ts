export const projectItems = [
  {
    id: "nova-architecture",
    image: "/assets/projects/project-thumb-01.webp",
    category: "web",
  },
  {
    id: "flowly-workspace",
    image: "/assets/projects/project-thumb-02.webp",
    category: "web",
  },
  {
    id: "social-loop",
    image: "/assets/projects/project-thumb-03.webp",
    category: "mobile",
  },
  {
    id: "streamline-live",
    image: "/assets/projects/project-thumb-04.webp",
    category: "mobile",
  },
  {
    id: "courtside-collect",
    image: "/assets/projects/project-thumb-05.webp",
    category: "web",
  },
  {
    id: "orbit-commerce",
    image: "/assets/projects/project-thumb-06.webp",
    category: "web",
  },
  {
    id: "canvas-studio",
    image: "/assets/projects/project-thumb-07.webp",
    category: "website",
  },
  {
    id: "aurum-market",
    image: "/assets/projects/project-thumb-08.webp",
    category: "web",
  },
  {
    id: "vision-xr",
    image: "/assets/projects/project-thumb-09.webp",
    category: "website",
  },
  {
    id: "pulse-mobile",
    image: "/assets/projects/project-thumb-10.webp",
    category: "mobile",
  },
  {
    id: "securely",
    image: "/assets/projects/project-thumb-11.webp",
    category: "seo",
  },
] as const;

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
