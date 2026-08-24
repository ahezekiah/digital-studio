'use client';

interface PancakeAnimationProps {
    active: boolean;
    color: string;
}

const layers = [
    {
        width: 80,
        color: '#d97706',
        label: 'frontend'
    },
    {
        width: 85,
        color: '#c026d3',
        label: 'backend'
    },
    {
        width: 90,
        color: '#7c3aed',
        label: 'databases'
    },
    {
        width: 95,
        color: '#1e3a5f',
        label: 'infrastuctures'
    },
];

export default function PancakeAnimation({ active, color }: PancakeAnimationProps) {
    return (
        <div className="relative flex flex-col items-center gap-1.5">
            {/* Steam */}
            {active && (
                <div className="absolute -top-6 flex gap-3">
                    {[0, 1, 2].map((index) => (
                        <div key={index} className="w-0.5 rounded-full" 
                            style={{ 
                                height: '20px', 
                                background: `linear-gradient(to top, ${color}60, transparent)`, 
                                animation: `role-float ${1 + index * 0.3}s ease-in-out ${index * 0.2}s infinite`
                            }}/>
                    ))}
                </div>
            )}
            {/* Stack */}
            {layers.map((layer, index) => (
                <div key={index} className="relative flex items-center justify-center rounded-full"
                    style={{ 
                        width: `${layer.width}px`,
                        height: '18px',
                        background: `linear-gradient(135deg, ${layer.color}cc, ${layer.color}88)`,
                        border: `1px solid ${layer.color}`,
                        boxShadow: active ? `0 4px 12px ${layer.color}40` : 'none',
                        transform: active ? 'translateY(0) scaleX(1)' : 'translateY(-30px) scaleX(0.5)',
                        opacity: active ? 1 : 0,
                        transition: `all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.08}s`
                    }}>
                        <span className="font-mono text-[8px] text-white/90">
                            {layer.label}
                        </span>
                </div>
            ))}
            {/* Plate */}
            <div className="rounded-full"
                style={{
                    width: '110px',
                    height: '8px',
                    background: `linear-gradient(135deg, #374151, #1f2937)`,
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    transform: active ? 'scaleX(1)' : 'scale(0.7)',
                    opacity: active ? 1 : 0.4,
                    transition: 'all 0.3s ease'
                }}/>
        </div>
    );
}