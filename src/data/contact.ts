export interface ContactLink {
    label: string;
    value: string;
    href: string;
    type: 'email' | 'github' | 'linkedin' | 'discord' | 'resume'
}

export const contactLinks: ContactLink[] = [
    {
        label: 'Email',
        value: 'Send Me An Email',
        href: 'mailto:amandanicolehezekiah@gmaill.com',
        type: 'email'
    },
    {
        label: 'LinkedIn',
        value: 'Connect With Me',
        href: 'https://www.linkedin.com/in/amanda-hezekiah',
        type: 'linkedin'
    },
    {
        label: 'GitHub',
        value: '@ahezekiah',
        href: 'https://github.com/ahezekiah',
        type: 'github'
    },
    {
        label: 'Discord',
        value: '@mandabratmad',
        href: 'https://discord.com/users/867177172502446080',
        type: 'discord'
    },

    {
        label: 'Full-Stack Developer',
        value: 'View My Resume',
        href: '/resumes/Amanda-Hezekiah_Full-Stack-Developer.pdf',
        type: 'resume'
    },
    {
        label: 'Frontend Developer',
        value: 'View My Resume',
        href: '/resumes/Amanda-Hezekiah_Frontend-Developer.pdf',
        type: 'resume'
    },
];