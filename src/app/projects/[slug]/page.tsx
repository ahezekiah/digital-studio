import { notFound } from "next/navigation";
import ProjectDetail from "@/components/projects/ProjectDetail";
import { projects } from '@/data/projects';
import type { Metadata } from "next";

interface ProjectPageProps {
    params: Promise<{ slug: string; }>;
}

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug
    }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
    const { slug } = await params;
    const project = projects.find((item) => item.slug === slug);
    
    if (!project) {
        return {
            title: 'Project Not Found'
        }
    }

    return {
        title: project.title,
        description: project.description
    }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
    const { slug } = await params;
    const project = projects.find((item) => item.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <ProjectDetail project={project}/>
    );
}