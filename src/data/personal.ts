import type { PersonalInfo } from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Marwan Ahmed",
  title: "Software Engineer",
  bio: "Software engineer based in Dhaka, Bangladesh. I build web applications, developer tooling, and backend services. Currently working with TypeScript, Next.js, Node.js, and Go.",
  shortBio: "Software engineer building web apps and distributed tools.",
  email: "marwan@example.com",
  location: "Dhaka, Bangladesh",
  avatarUrl: "/images/avatar.jpg",
  resumeUrl: "/resume.pdf",
  socials: [
    {
      platform: "GitHub",
      url: "https://github.com/marwan",
      label: "GitHub Profile",
    },
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/in/marwan",
      label: "LinkedIn Profile",
    },
    {
      platform: "Twitter",
      url: "https://twitter.com/marwan",
      label: "Twitter Profile",
    },
  ],
  stats: {
    yearsOfExperience: 4,
    projectsCompleted: 18,
    openSourceContributions: 24,
  },
};
