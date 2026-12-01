import {
  projects,
  featuredProjects as featuredProjectList,
  teamMembers as teamMembersData,
  testimonials,
  projectCategories,
  companyStats,
  companyValues,
  leadership,
  services,
  mainNavigation,
  footerNavigation,
} from "./data";
import { HOME_FEATURED_IMAGES } from "./constants";
import type { Project, ProjectCategory, TeamMember, Testimonial } from "@/lib/types";

export { companyStats, companyValues, leadership, services, mainNavigation, footerNavigation };

export const projectItems = projects;
export const teamMembers = teamMembersData;
export const testimonialItems = testimonials;
export const portfolioCategories = projectCategories;
export const featuredProjects = featuredProjectList;

export type FeaturedItem = {
  id: "product-design" | "brand-experience" | "mobile-products" | "conversion-platforms" | "digital-systems" | "growth-websites";
  title: string;
  image: string;
};

export const featuredItems: readonly FeaturedItem[] = [
  { id: "product-design", title: "REPLACE_WITH_FEATURED_PRODUCT_DESIGN_TITLE", image: HOME_FEATURED_IMAGES["product-design"] },
  { id: "brand-experience", title: "REPLACE_WITH_FEATURED_BRAND_EXPERIENCE_TITLE", image: HOME_FEATURED_IMAGES["brand-experience"] },
  { id: "mobile-products", title: "REPLACE_WITH_FEATURED_MOBILE_PRODUCTS_TITLE", image: HOME_FEATURED_IMAGES["mobile-products"] },
  { id: "conversion-platforms", title: "REPLACE_WITH_FEATURED_CONVERSION_PLATFORMS_TITLE", image: HOME_FEATURED_IMAGES["conversion-platforms"] },
  { id: "digital-systems", title: "REPLACE_WITH_FEATURED_DIGITAL_SYSTEMS_TITLE", image: HOME_FEATURED_IMAGES["digital-systems"] },
  { id: "growth-websites", title: "REPLACE_WITH_FEATURED_GROWTH_WEBSITES_TITLE", image: HOME_FEATURED_IMAGES["growth-websites"] },
];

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
  return projects.find((item) => item.id === id);
}

export function selectProjects(ids: readonly ProjectId[]) {
  return ids.map((id) => {
    const project = projects.find((item) => item.id === id);

    if (!project) {
      throw new Error(`Unknown project: ${id}`);
    }

    return project;
  });
}

export type ProjectItem = Project;
export type ProjectId =
  | "nova-architecture"
  | "flowly-workspace"
  | "social-loop"
  | "streamline-live"
  | "courtside-collect"
  | "orbit-commerce"
  | "canvas-studio"
  | "aurum-market"
  | "vision-xr"
  | "pulse-mobile"
  | "securely";
export type TestimonialItem = Testimonial;
export type TeamMemberItem = TeamMember;
export type PortfolioCategory = ProjectCategory;
export type { CompanyInfo } from "@/lib/types";
export type { CompanyStat } from "@/lib/types";
export type { TeamMember } from "@/lib/types";
export type { Project } from "@/lib/types";
export type { Service } from "@/lib/types";
export type { Testimonial } from "@/lib/types";
export type { NavigationItem } from "@/lib/types";
