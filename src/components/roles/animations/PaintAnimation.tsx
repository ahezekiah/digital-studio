'use client';

interface PaintAnimationProps {
    active: boolean;
    color: string;
}

export default function PaintAnimation({ active, color }: PaintAnimationProps) {
    return (
        <div className="relative flex flex-col items-center">
            {/* Brush */}
            <div className="relative h-22.5 w-20"
                style={{
                    transformOrigin: 'center bottom',
                    animation: active ? 'brush-spin 1s ease-in-out infinite' : 'none'
                }}>
                {/* Handle */}
                <div className="absolute left-1/2 top-2.5 h-12.5 w-2 -translate-x-1/2 rounded-full bg-amber-800"/>
                {/* Ferrule */}
                <div className="absolute left-1/2 top-14 h-2.5 w-3.5 -translate-x-1/2 rounded-sm bg-linear-to-b from-slate-400 to-slate-600"/>
                {/* Bristles */}
                <div className="absolute left-1/2 top-16 h-5.5 w-4 -translate-x-1/2 rounded-b-[50%]"
                    style={{
                        background: `linear-gradient(to bottom, ${color}, ${color}88)`,
                        opacity: active ? 1 : 0.5,
                        boxShadow: active ? `0 0 12px ${color}60` : 'none'
                    }}/>
            </div>
            {/* Paint Strokes */}
            <div className="absolute bottom-0 h-6 w-30">
                <div className="absolute left-2.5 top-2.5 h-1.5 origin-left rounded-full" 
                    style={{
                        width: '100px',
                        background: color,
                        transform: active ? 'scaleX(1) rotate(-2deg)' : 'scaleX(0)',
                        opacity: 0.8,
                        transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}/>
                <div className="absolute left-3.5 top-4 h-0.75 origin-left rounded-full" 
                    style={{
                        width: '92px',
                        background: color,
                        transform: active ? 'scaleX(1) rotate(2deg)' : 'scaleX(0)',
                        opacity: 0.4,
                        transition: 'transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.1'
                    }}/>
            </div>
            {/* Color Drops */}
            {active &&  [0, 1, 2].map((index) => (
                <span key={index} className="absolute h-1.5 w-1.5 rounded-full"
                    style={{
                        background: color,
                        left: `${25 + index * 18}%`,
                        bottom: `${10 + (index % 2) * 8}%`,
                        opacity: 0.6,
                        animation: `role-float ${1 + index * 0.4}s ease-in-out ${index * 0.2}s infinite`,
                        boxShadow: `0 0 8px ${color}80`
                    }}/>
            ))}
        </div>
    );
}