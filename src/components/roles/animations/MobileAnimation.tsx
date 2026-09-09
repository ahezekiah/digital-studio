'use client';

interface MobileAnimationProps {
    active: boolean;
    color: string;
}

export default function MobileAnimation({ active, color }: MobileAnimationProps) {
    return (
        <div className="relative flex h-full w-full items-center justify-center">
            {/* Background Glow */}
            <div className="pointer-events-none absolute h-28 w-28 rounded-full blur-3xl"
                style={{
                    background: `${color}20`,
                    opacity: active ? 1 : 0.25,
                    transform: active ? 'scale(1.2)' : 'scale(1)',
                    transition: 'all 0.4s ease'
                }}/>
            {/* Floating Mobile Labels */}
            {active && (
                <>
                    <span className="absolute left-[4%] top-[15%] font-mono text-[8px]"
                        style={{
                            color: `${color}90`,
                            animation: 'role-float 1.8s ease-in-out infinite'
                        }}>
                        widget
                    </span>
                    <span className="absolute right-[3%] top-[24%] font-mono text-[8px]"
                        style={{
                            color: `${color}90`,
                            animation: 'role-float 2.1s ease-in-out 0.2s infinite'
                        }}>
                        state
                    </span>
                    <span className="absolute bottom-[16%] left-[6%] font-mono text-[8px]"
                        style={{
                            color: `${color}90`,
                            animation: 'role-float 2.4s ease-in-out 0.4s infinite'
                        }}>
                        route
                    </span>
                    <span className="absolute bottom-[18%] right-[3%] font-mono text-[8px]"
                        style={{
                            color: `${color}90`,
                            animation: 'role-float 2s ease-in-out 0.6s infinite'
                        }}>
                        api
                    </span>
                </>
            )}
            {/* Phone */}
            <div className="relative z-10 h-29.5 w-15.5 overflow-hidden rounded-[15px] border-[3px] bg-[#050a0c]"
                style={{
                    borderColor: active ? color : '#374151',
                    boxShadow: active ? `0 0 24px ${color}60, inset 0 0 15px ${color}10` : `0 5px 15px rgba(0, 0, 0, 0.5)`,
                    transform: active ? 'rotate(-4deg) scale(1.08)' : 'rotate(0deg) scale(1)',
                    transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}>
                {/* Speaker */}
                <div className="absolute left-1/2 top-1.5 z-20 h-0.75 w-2 -translate-x-1/2 rounded-full bg-slate-600"/>
                {/* Camera */}
                <div className="absolute right-3.5 top-1.25 z-20 h-0.75 w-0.75 rounded-full bg-slate-500"/>
                {/* App Screen */}
                <div className="absolute inset-1 overflow-hidden rounded-[10px] bg-[#07140f]">
                    {/* Top App Bar */}
                    <div className="flex h-4.75 items-center justify-between px-2"
                        style={{
                            background: `${color}15`
                        }}>
                        <div className="h-1.5 w-4 rounded-full"
                            style={{
                                background: color
                            }}/>
                        <div className="flex-gap-[2px">
                            <div className="h-1 w-1 rounded-full bg-white/50"/>
                            <div className="h-1 w-1 rounded-full bg-white/50"/>
                            <div className="h-1 w-1 rounded-full bg-white/50"/>
                        </div>
                    </div>
                    {/* Hero Card */}
                    <div className="mx-1.5 mt-2 h-7 rounded-md"
                        style={{
                            background: `linear-gradient(135deg. ${color}50, ${color}10)`,
                            transform: active ? 'translateX(0)' : 'translateX(-15px)',
                            opacity: active ? 1 : 0.45,
                            transition: 'all 0.45s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}>
                        <div className="p-1.5">
                            <div className="mb-1 h-1 w-5 rounded-full bg-white/70"/>
                            <div className="h-1 w-8 rounded-full bg-white/30"/>
                        </div>
                    </div>
                    {/* App List */}
                    <div className="mt-2 space-y-1 px-1.5">
                        {[0, 1, 2].map((index) => (
                            <div key={index} className="flex h-3.25 items-center gap-1nrounded bg-white/4.5 px-1"
                                style={{
                                    transform: active ? 'translateX(0)' : 'translateX(15px)',
                                    opacity: active ? 1 : 0.3,
                                    transition: `all 0.4s cubic-bezier(0.16, 1, 0.3, 1)${index * 0.08}s`
                                }}>
                                <div className="h-2 w-2 rounded-sm"
                                    style={{
                                        background: `${color}80`
                                    }}/>
                                <div className="space-y-0.5">
                                    <div className="h-0.5 w-5 rounded-full bg-white/40"/>
                                    <div className="h-0.5 w-3 rounded-full bg-white/20"/>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Bottom Nav */}
                    <div className="absolute bottom-0 left-0 right-0 flex h-4 items-center justify-around border-t border-white/6 bg-[#07100d]">
                        {[0, 1, 2].map((index) => (
                            <div key={index} className="h-1 w-1 rounded-full"
                                style={{
                                    background: index === 0 ? color : 'rgba(255, 255, 255, 0.2)',
                                    boxShadow: active && index === 0 ? `0 0 5px ${color}` : 'none'
                                }}/>
                        ))}
                    </div>
                </div>
            </div>
            {/* Swipe Indicator */}
            <div className="absolute bottom-0.75 left-1/2 h-0.5 -translate-x-1/2 rounded-full"
                style={{
                    width: active ? '46px' : '18px',
                    background: color,
                    opacity: active ? 0.7 : 0.2,
                    transition: 'all 0.4s ease'
                }}/>
            {/* Touch Ripple */}
            {active && (
                <div className="pointer-events-none absolute right-[29%] top-[48%] h-5 w-5 rounded-full border"
                    style={{
                        borderColor: `${color}80`,
                        animation: 'mobile-touch 1.5s ease-out infinite'
                    }}/>
            )}
        </div>
    );
}