export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
  /** A single year, or a range such as "2023 - 2025" for longer academic work. */
  year: number | string;
  imageUrl?: string;
  /** Describes the image when it is not a screenshot of the running project. */
  imageAlt?: string;
  category?: string;
  isAcademic?: boolean;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  fileUrl?: string;
  fileAssetId?: string;
  /** Earlier titles of the same certificate, still present in older databases. */
  aliasTitles?: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  tech: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  gpa?: string;
  scoreLabel?: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
  icon?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface PortfolioBio {
  name: string;
  title: string;
  roles: string[];
  tagline: string;
  about: string;
  location: string;
  email: string;
  alternativeEmail?: string;
  phone?: string;
  availableForWork: boolean;
  profilePhotoAssetId?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface AdminProject {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  demoLink?: string;
  githubLink?: string;
  imageAssetId?: string;
}
