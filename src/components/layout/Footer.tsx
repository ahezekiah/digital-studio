import Link from "next/link";
import { GitHub, LinkedIn, Discord } from "@deemlol/next-icons";

const navigation = [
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
    {
        label: 'Contact',
        href: '#contact'
    },
];

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="relative border-t border-white/6 px-6 py-10">
            <div className="mx-auto max-w-7xl">
                <div className="flex flex-col gap-8 md:flex-row md:items-center md: justify-between">
                    <div>
                        <Link href='#home' className="inline-flex items-center gap-3">
                            <span className="text-xl font-black text-[#f0eeff]">AH</span>
                            <span className="font-mono text-xs text-[#c026d3]">{'// Developer + Designer'}</span>
                        </Link>
                        <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#8b7da8]">
                            Developer and designer building web, mobile, and interactive digital experiences.
                        </p>
                    </div>
                    <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
                        {navigation.map((item) => (
                            <Link key={item.label} href={item.href} className="text-sm text-[#b7da8] transition-colors hover:text-[#c026d3]">
                                {item.label}
                            </Link>
                        ))}
                    </nav> 
                    <div className="flex gap-3">
                        <a href="https://www.linkedin.com/in/amanda-hezekiah" target="_blank" rel="noopeneer noreferrer" aria-label="LinkedIn"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/8 text-[#8b7da8] transition-all hover:border-[#c026d3]/40">
                            <LinkedIn size={18} className="hover:text-[#c026d3]"/>
                        </a>
                        <a href="https://github.com/ahezekiah" target="_blank" rel="noopeneer noreferrer" aria-label="GitHub"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/8 text-[#8b7da8] transition-all hover:border-[#818cf8]/40 ">
                            <GitHub size={18} className="hover:text-[#818cf8]"/>
                        </a>
                        <a href="https://discord.com/users/867177172502446080" target="_blank" rel="noopeneer noreferrer" aria-label="Discord"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/8 text-[#8b7da8] transition-all hover:border-[#c026d3]/40 ">
                            <Discord size={18} className="hover:text-[#c026d3]"/>
                        </a>
                    </div>
                </div>
                <div className="mt-10 flex-flex-col gap-3 border-t border-white/5 pt-6 text-xs text-[#8b7da8] sm:flex-row sm:items-center sm:justify-between">
                    <p>Copyright &copy; {year} Amanda Hezekiah. All Right Reserved.</p>
                    {/* <p className="font-mono"></p> */}
                </div>
            </div>
        </footer>
    );
}