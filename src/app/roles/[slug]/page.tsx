import { notFound } from "next/navigation";
import RoleDetail from "@/components/roles/RoleDetail";
import { roles } from "@/data/roles";
import type { Metadata } from "next";

interface RolePageProps {
    params: Promise<{ slug: string; }>;
}

export function generateStaticParams() {
    return roles.map((role) => ({
        slug: role.slug
    }));
}

export async function generateMetadata({ params }: RolePageProps): Promise<Metadata> {
    const { slug } = await params;
    const role = roles.find((item) => item.slug === slug);

    if (!role) {
        return {
            title: 'Role Not Found'
        }
    }
    
    return {
        title: role.title,
        description: role.description
    }
}

export default async function RolePage({ params }: RolePageProps) {
    const { slug } = await params;
    const role = roles.find((item) => item.slug === slug);
    if (!role) {
        notFound();
    }

    return (
        <RoleDetail role={role} />
    );
}