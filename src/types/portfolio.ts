export type RoleSlug = 'frontend' | 'full-stack' | 'ui-ux' | 'graphic-design' | 'mobile-frontend';
export type SkillCategory = 'frontend' | 'mobile' | 'desktop' | 'backend' |'database-cloud' | 'ui-ux' | 'graphic-design' | 'tools';
export type RoleAnimation = 'pancakes' | 'code' | 'mobile' | 'paint' | 'graphics';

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

export interface ProjectMilestone {
    label: string;
    time: string;
    description: string;
}

export interface ProjectLink {
    label: string;
    url: string;
    type: 'github' | 'live' | 'figma' | 'canva' | 'adobe-xd' | 'framer';
}

export interface Project {
    slug: string;
    title: string;
    subtitle: string;
    roles: RoleSlug[];
    period: string;
    duration: string;
    description: string;
    responsibilities: string[];
    impact: string[];
    technologies: string[];
    color: string;
    accentColor: string;
    thumbnail?: string;
    screenshots?: string[];
    links?: ProjectLink[];
    milestones?: ProjectMilestone[];
}

export interface Skill {
    name: string;
    category: SkillCategory;
    icon?: string;
    description: string;
    projects: string[];
}