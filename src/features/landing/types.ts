export type { Locale } from "@/features/locale-routing/types";

export interface Link {
  label: string;
  href: string;
}

export type SolutionId = "mvp" | "product" | "ai" | "rescue";

export interface Solution {
  id: SolutionId;
  /** The problem, in the client's words. */
  pain: string;
  offer: string;
  description: string;
}

export type ProjectId = "tcaps" | "chatbot" | "visa" | "novaris" | "ruvia";

export interface Project {
  id: ProjectId;
  name: string;
  description: string;
  /** How far along the project is. Always true, never embellished. */
  stage: string;
  href?: string;
  /** What the capsule window shows, for people who cannot see it. */
  mediaAlt: string;
}

export interface Term {
  headline: string;
  description: string;
}

export interface ProcessStep {
  name: string;
  description: string;
}

export interface Question {
  question: string;
  answer: string;
}

export interface LandingContent {
  meta: {
    title: string;
    description: string;
    ogImage: string;
    ogAlt: string;
  };
  brand: {
    homeLabel: string;
    tagline: string;
    email: Link;
  };
  nav: {
    label: string;
    footerLabel: string;
    localeLabel: string;
    skipLabel: string;
    items: readonly Link[];
  };
  /** The one action of the page. It keeps the same words everywhere. */
  cta: Link;
  hero: {
    headline: readonly string[];
    lead: string;
  };
  solutions: {
    headline: string;
    lead: string;
    items: readonly Solution[];
  };
  work: {
    headline: string;
    lead: string;
    projects: readonly Project[];
    yours: { name: string; description: string };
    note: string;
    film: { play: string; pause: string };
    /** Labels of the visa drawing: the new month and the original one. */
    months: readonly [string, string];
  };
  agreement: {
    figure: string;
    claim: string;
    detail: string;
    terms: readonly Term[];
  };
  process: {
    headline: string;
    steps: readonly ProcessStep[];
  };
  questions: {
    headline: string;
    lead: string;
    items: readonly Question[];
  };
  contact: {
    headline: readonly string[];
    lead: string;
    action: Link;
  };
  notFound: {
    headline: string;
    lead: string;
    action: Link;
  };
}
