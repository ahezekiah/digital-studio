'use client';

interface CodeAnimationProps {
    active: boolean;
    color: string;
}

const codeWords = ['const', 'return', 'async', 'type'];

export default function CodeAnimation({ color, active }: CodeAnimationProps) {
    return (
        <div className="relative flex h-full items-center justify-center">
            <div className="relative flex items-center gap-2">
                {/* Left */}
                <span className="block font-mono text-[3.5rem] font-black leading-none"
                    style={{ 
                        color,
                        transform: active ? 'translateX(-14px)' : 'translateX(0)',
                        transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                        textShadow: active ? `0 0 20px ${color}` : 'none'
                    }}>
                    {'<'}
                </span>
                {/* Middle */}
                <div className="flex flex-xol items-center gap-0.5"
                    style={{ 
                        opacity: active ? 1 : 0.4,
                        transform: active ? 'scaleY(1)' : 'scaleY(0.6)',
                        transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.05s'
                    }}>
                        <div className="h-0.5 w-16 rounded-full" style={{ background: `${color}60`}}/>
                        <span className="font-mono text-xl font-bold text-amber-400"
                            style={{
                                animation: active ? 'code-blink 1.5s ease-in-out infinite' : 'none'
                            }}>
                            /
                        </span>
                        <div className="h-0.5 w-12 rounded-full" style={{ background: `${color}40`}}/>
                </div>
                {/* Right */}
                <span className="block font-mono text-[3.5rem] font-black leading-none"
                    style={{ 
                        color,
                        transform: active ? 'translateX(14px)' : 'translateX(0)',
                        transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                        textShadow: active ? `0 0 20px ${color}` : 'none'
                    }}>
                    {'>'}
                </span>
            </div>
            {/* Floating Words */}
            {active && (
                <div className="pointer-events-none absolute inset-0">
                    {codeWords.map((word, index) => (
                        <div key={word} className="absolute font-mono text-[9px]"
                            style={{
                                color: `${color}70`,
                                top: `${15 + (index % 2) * 55}%`,
                                left: `${5 + index * 22}%`,
                                animation: `role-float ${1.5 + index * 0.3}s ease-in-out ${index * 0.2}s infinite`
                            }}>
                            {word}
                        </div>
                    ))}
                </div>
            )}
            {/* Glow */}
            <div className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                    background: `radial-gradient(ellipse at center, ${color}15 0%, transparent 70%)`,
                    opacity: active ? 1 : 0,
                    transition: 'opacity 0.3s ease'
                }}/>
        </div>
    );
}