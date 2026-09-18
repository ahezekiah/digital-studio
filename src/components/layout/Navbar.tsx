'use client';

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
    {
        label: 'Home',
        href: '#home'
    },
    {
        label: 'Roles',
        href: '#roles'
    },
    {
        label: 'Skills',
        href: '#skills'
    },
    {
        label: 'About',
        href: '#about'
    },
    // {
    //     label: 'Contact',
    //     href: '#contact'
    // },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        function handleScroll() {
            setScrolled(window.scrollY > 40);
        }

        handleScroll();

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    function closeMenu() {
        setMenuOpen(false);
    }
    return (
        <header className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${scrolled ? 'border-b border-white/5 bg-[#06050f]/85 backdrop-blur-xl' : 'bg-transparent'}`}>
            <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
                {/* Brand */}
                <Link href='#home' className="group flex items-center gap-2" onClick={closeMenu}>
                    <span className="bg-linear-to-br from-white via-purple-200 to-fuchsia-500 bg-clip-text font-(family-name:--font-display) text-xl font-black tracking-tight text-transparent">
                        AH
                    </span>
                    <span className="hidden font-mono text-xs text-fuchsia-400/80 sm:inline">
                        {'// Developer + Designer'}
                    </span>
                </Link>
                {/* Desktop */}
                <div className="hidden items-center gap-8 md:flex">
                    {links.map((link) => (
                        <Link key={link.href} href={link.href} className="text-sm font-medium text-white/55 transition duration-200 hover:text-fuchsia-300">
                            {link.label}
                        </Link>
                    ))}
                    <Link href='#contact' 
                        className="rounded-full bg-linear-to-r from-fuchsia-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(192,38,211,0.25)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_35px_rgba(192,38,211,0.5)]">
                        Let&apos;s Talk
                    </Link>
                </div>
                {/* Mobile Button */}
                <button 
                    type="button" 
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white md:hidden" 
                    onClick={() => setMenuOpen((current) => !current)} 
                    aria-label={menuOpen ? 'Close Menu' : 'Open Menu'} aria-expanded={menuOpen}>
                    {menuOpen ? (
                        <X size={20} />
                    ) : (
                        <Menu size={20} />
                    )}
                </button>
            </nav>
            {/* Mobile Menu */}
            <div className={`overflow-hidden border-t border-white/5 bg-[#06050f]/95 backdrop-blur-xl transition-all duration-300 md:hidden ${menuOpen ? 'max-h-105 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="flex flex-col gap-2 px-6 py-5">
                    {links.map((link) => (
                        <Link key={link.href} href={link.href} onClick={closeMenu} className="rounded-xl px-4 py-3 text-sm text-white/65 transition hover:bg-white/5 hover:text-fuchsia-300">
                            {link.label}
                        </Link>
                    ))}
                    <Link href='#contact' onClick={closeMenu} className="mt-2 rounded-xl bg-linear-to-r from-fuchsia-600 to-violet-600 px-4 py-3 text-center text-sm font-semibold text-white">
                        Let&apos;s Talk
                    </Link>
                </div>
            </div>
        </header>
    );
}