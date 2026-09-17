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
            
        </footer>
    );
}