import type { Project } from '@/types/portfolio';
import ProjectTimelineCard from './ProjectTimelineCard';

interface ProjectTimelineProps {
    projects: Project[];
    accentColor: string;
}

export default function ProjectTimeline({ projects, accentColor }: ProjectTimelineProps) {
    if (!projects || projects.length === 0) {
        return (
            <div className='py-16 text-center text-[#8b7da8]'>
                No Projects Available In This Role Yet. Check Back Later!
            </div>
        );
    }
    return (
        <div className='relative'>
            {/* Figma-Style Timeline Line */}
            <div className='absolute left-6 top-0 h-full w-px'
                style={{ 
                    background: `linear-gradient(to bottom, ${accentColor}, ${accentColor}55, transparent)`,
                    animation: 'timeline-grow 1s ease both',
                    transformOrigin: 'top',
                }}/>
            <div className='space-y-8 pl-18'>
                {projects.map((project, index) => (
                    <ProjectTimelineCard key={project.slug} project={project} index={index} accentColor={accentColor} />
                ))}
            </div>
        </div>
    );
}