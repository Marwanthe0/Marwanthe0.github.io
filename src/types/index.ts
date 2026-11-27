export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
  status: "completed" | "in-progress" | "archived";
  year: number;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string | null; // null = present
  description: string[];
  techStack: string[];
  location: string;
  type: "full-time" | "part-time" | "freelance" | "internship";
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools" | "design" | "other";
}

export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  bio: string;
  shortBio: string;
  email: string;
  location: string;
  avatarUrl: string;
  resumeUrl: string;
  socials: SocialLink[];
  stats: {
    yearsOfExperience: number;
    projectsCompleted: number;
    openSourceContributions: number;
  };
}
