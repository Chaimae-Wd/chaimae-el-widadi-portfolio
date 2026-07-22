export type Locale = "fr" | "en";

export type NavigationItem = {
    label: string;
    href: string;
};

export type SocialLink = {
    label: string;
    href: string;
};

export type Project = {
    slug: string;
    title: string;
    shortDescription: string;
    description: string;
    technologies: string[];
    image: string;
    githubUrl?: string;
    demoUrl?: string;
    featured: boolean;
};

export type SkillCategory = {
    title: string;
    skills: string[];
};

export type ExperienceItem = {
    period: string;
    title: string;
    organization: string;
    description: string;
};

export type Certification = {
    title: string;
    organization: string;
    date: string;
    image?: string;
    credentialUrl?: string;
};