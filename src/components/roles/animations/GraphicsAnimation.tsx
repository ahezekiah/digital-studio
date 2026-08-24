'use client';

interface GraphicsAnimationProps {
    active: boolean;
    color: string;
}

const shapes = [
    {
        symbol: '●',
        x: -48,
        y: -30,
        color: '#22d3ee'
    },
    {
        symbol: '■',
        x: 47,
        y: -27,
        color: '#f59e0b'
    },
    {
        symbol: '▲',
        x: -46,
        y: 35,
        color: '#c026d3'
    },
    {
        symbol: '✦',
        x: 49,
        y: 32,
        color: '#f472b6'
    },
];

export default function GraphicsAnimation({ active, color }: GraphicsAnimationProps) {
    return (
        <div className="relative flex h-full items-center justify-center">
            {/* Glow */}
            <div className="absolute h-28 w-28 rounded-full blur-3xl"
                style={{
                    background: `${color}20`,
                    opacity: active ? 1 : 0.3,
                    transition: 'opacity 0.3s ease'
                }}/>
            {/* Poster */}
            <div className="relative z-10 flex h-20.5 w-16 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-linear-to-br from-fuchsia-500 via-purple-600 to-cyan-500 shadow-xl"
                style={{
                    transform: active ? 'rotate(-4deg) scale(1.06)' : 'rotate(0) scale(0.92)',
                    transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}>
                <span className="font-(family-name:--font-display) text-3xl font-black text-white">A</span>
                <div className="absolute -right-3 -top-3 h-8 w-8 rounded-full bg-yellow-300/30"/>
                <div className="absolute -bottom-3 left-3 h-8 w-8 rotate-45 bg-cyan-300/40"/>
            </div>
            {/* Shapes */}
            {shapes.map((shape, index) => (
                <span key={shape.symbol} className="absolute text-xl font-bold"
                    style={{
                        color: shape.color,
                        transform: active ? `translate(${shape.x}px, ${shape.y}px) rotate(${index % 2 === 0 ? -12 : 12}deg) scale(1)` : `translate(0, 0) scale(0)`,
                        opacity: active ? 1 : 0,
                        transition: `all 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.06}s`
                    }}>
                    {shape.symbol}
                </span>
            ))}
        </div>
    );
}