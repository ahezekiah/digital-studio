import type { Project } from '@/types/portfolio';
import ProjectTimelineCard from './ProjectTimelineCard';
import { motion, useScroll, useSpring } from 'motion/react';
import { useRef } from 'react';

interface ProjectTimelineProps {
    projects: Project[];
    accentColor: string;
}

export default function ProjectTimeline({ projects, accentColor }: ProjectTimelineProps) {
    const timelineRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ 
        target: timelineRef,
        offset: [
            'start 85%',
            'end 65%'
        ] 
    });

    const lineScale = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

    if (!projects || projects.length === 0) {
        return (
            <div className='py-16 text-center text-[#8b7da8]'>
                No Projects Available In This Role Yet. Check Back Later!
            </div>
        );
    }
    return (
        <div className='relative' ref={timelineRef}>
            {/* Figma-Style Timeline Line */}
            <motion.div aria-hidden='true' className='absolute bottom-0 left-6 top-0 w-px origin-top'
                style={{ 
                    scaleY: lineScale,
                    background: `linear-gradient(to bottom, ${accentColor}, ${accentColor}70, transparent)`
                }}/>
            <div className='space-y-8 pl-18'>
                {projects.map((project, index) => (
                    <motion.div key={project.slug} initial={{ opacity: 0, x: 35 }}
                        whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25}}
                        transition={{ 
                            duration: 0.55, 
                            delay: index * 0.07, 
                            ease: [0.16, 1, 0.3, 1] 
                        }}>
                        <ProjectTimelineCard project={project} index={index} accentColor={accentColor} />
                    </motion.div>
                ))}
            </div>
        </div>
    );
}