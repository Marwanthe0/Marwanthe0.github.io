export type ProjectCategory = "fullstack" | "ml" | "systems" | "frontend";

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  highlights: string[];
  category: ProjectCategory;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  status: "completed" | "active";
  year: number;
}

export interface GitHubRepoItem {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  topics: string[];
  updated_at: string;
}

export interface Credential {
  id: string;
  title: string;
  organization: string;
  period: string;
  metric: string;
  detail: string;
  category: "education" | "certification" | "award";
}

export interface CompetitivePlatform {
  id: string;
  platform: string;
  handle: string;
  maxRating: string;
  note?: string;
  solved: string;
  url: string;
}

export interface IupcContest {
  id: string;
  contest: string;
  year: number;
  rank: string;
  team: string;
}

export type SkillCategory = "languages" | "backend-web" | "ml-data" | "tools";

export interface Skill {
  name: string;
  category: SkillCategory;
}

export interface SocialLink {
  platform: "GitHub" | "LinkedIn" | "Codeforces" | "LeetCode" | "CodeChef" | "Email";
  url: string;
  label: string;
  handle: string;
}

export interface PersonalInfo {
  name: string;
  shortName: string;
  handle: string;
  role: string;
  university: string;
  universityShort: string;
  cgpa: string;
  bio: string;
  shortBio: string;
  email: string;
  location: string;
  avatarUrl: string;
  availability: string;
  focus: string[];
  currentlyLearning: string[];
  quote: string;
  socials: SocialLink[];
  metrics: {
    problemsSolved: string;
    leetcodePeak: string;
    leetcodePercentile: string;
    codeforcesPeak: string;
    codeforcesRank: string;
    publicRepos: number;
  };
}
