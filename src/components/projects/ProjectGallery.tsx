'use client';

import Image from "next/image";

interface ProjectGalleryProps {
    images: string[];
    title: string;
    color: string;
}

export default function ProjectGallery({ images, title, color }: ProjectGalleryProps) {
    if (!images.length) {
        return null;
    }
    return (
        <section className="mt-20">
            <div className="mb-8">
                <p className="mb-2 font-mono text-xs tracking-[0.15em]" style={{ color }}>
                    PROJECT MEDIA
                </p>
                <h2 className="font-(family-name:--font-display) text-3xl font-black text-[#f0eeff]">
                    See It In Action.
                </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {images.map((image, index) => (
                    <div key={index} className="group relative aspect-16/10 overflow-hidden rounded-2xl border border-white/10 bg-[#0e0c1e]"
                        style={{
                            animation: `project-image-in 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s both`
                        }}>
                        <Image src={image} alt={`${title} screenshot ${index + 1}`}
                            fill className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"/>
                        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                            style={{ 
                                background: `linear-gradient(to top, ${color}20 transparent 50%)`
                            }}/>
                    </div>
                ))}
            </div>
        </section>
    );
}