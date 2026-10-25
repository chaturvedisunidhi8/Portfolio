export interface NavItem {
  label: string;
  id: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  bullets: string[];
}

export type ProjectVisualKind = 'floorplan' | 'vehicle' | 'hospital' | 'rag';

export interface Project {
  id: string;
  title: string;
  description: string;
  visual: ProjectVisualKind;
  /** What problem the project solves — shown on card + modal. */
  problem: string;
  /** How it is solved — shown on card + modal. */
  solution: string;
  tags: string[];
  features: string[];
  challenges: string[];
  /** Ordered stages of the system architecture shown in the modal. */
  architecture: string[];
  github: string;
  live: string;
  /** The visually prominent hero project. */
  highlight?: boolean;
}

export interface OtherProject {
  title: string;
  description: string;
}

export interface SkillGroup {
  title: string;
  /** Key matched against the icon map in the UI layer. */
  icon: string;
  items: string[];
}

export interface EducationDetail {
  label: string;
  institution: string;
  year: string;
  detailLabel?: string;
  detail?: string;
}

export interface GitHubUser {
  public_repos: number;
  followers: number;
  following: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}
