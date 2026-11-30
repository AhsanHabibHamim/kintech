import {
  PROJECT_DATA,
  TEAM_MEMBERS,
  TESTIMONIAL_AVATARS,
  HOME_FEATURED_IMAGES,
  PORTFOLIO_CATEGORIES,
  type ProjectData,
  type TestimonialAvatar,
} from "./constants";

export const projectItems = PROJECT_DATA;
export const teamMembers = TEAM_MEMBERS;
export const testimonialItems = TESTIMONIAL_AVATARS;
export const portfolioCategories = PORTFOLIO_CATEGORIES;
export const featuredItems = [
  {
    id: "product-design",
    image: HOME_FEATURED_IMAGES["product-design"],
  },
  {
    id: "brand-experience",
    image: HOME_FEATURED_IMAGES["brand-experience"],
  },
  {
    id: "mobile-products",
    image: HOME_FEATURED_IMAGES["mobile-products"],
  },
  {
    id: "conversion-platforms",
    image: HOME_FEATURED_IMAGES["conversion-platforms"],
  },
  {
    id: "digital-systems",
    image: HOME_FEATURED_IMAGES["digital-systems"],
  },
  {
    id: "growth-websites",
    image: HOME_FEATURED_IMAGES["growth-websites"],
  },
] as const;

export type ProjectItem = ProjectData;
export type ProjectId = ProjectData["id"];
export type TestimonialItem = TestimonialAvatar;
export type { PortfolioCategory } from "./constants";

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
