export type RoleSlug = 'frontend' | 'full-stack' | 'ui-ux' | 'graphic-design';
export type SkillCategory = 'frontend' | 'backend' | 'database' | 'cloud' | 'ui-ux' | 'graphic-design' | 'tools';
export type RoleAnimation = 'pancakes' | 'code' | 'paint' | 'graphics';

export interface TimelineItem {
    date: string;
    title: string;
    description: string;
}

export interface Role {
    slug: RoleSlug;
    title: string;
    shortDescription: string;
    description: string;
    responsibilities: string[];
    skills: string[];
    icon: string;
    color: string;
    glowColor: string;
    projectCount: number;
    skillCount: string;
    animation: RoleAnimation;
}

export interface Project {
    id: string;
    slug: string;
    title: string;
    subtitle: string;
    description: string;
    overview: string;
    roles: RoleSlug;
    technologies: string[];
    skills: string[];
    responsibilities: string[];
    timeline: TimelineItem[];
    thumbnail: string;
    screenshots: [];
    githubUrl?: string;
    liveUrl?: string;
    figmaUrl?: string;
    canvaUrl?: string;
    featured: boolean;
}

export interface Skill {
    name: string;
    category: SkillCategory;
    projectSlugs: string[];
}