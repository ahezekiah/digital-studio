import type { Role } from "@/types/portfolio";

export const roles: Role[] = [
    {
        slug: 'full-stack',
        title: 'Full-Stack Developer',
        shortDescription: 'Building complete applications from interface to database.',
        description: 'I build web applications across frontend interfaces, backend servicres, APIs, databases, authentication, and deployment.',
        responsibilities: [
            'Build responsive frontend interfaces',
            'Develop APIs and backend services',
            'Design database schemas',
            'Implement authentication and authorization',
            'Intergrate third-party services',
            'Deploy web applications',
            'Debug frontend and backend issues',
        ],
        skills: [
            'React',
            'Next.js',
            'Node.js',
            'Express',
            'PostgreSQL',
            'MongoDB',
            'REST APIs',
            'Vercel',
            'OAuth / SSO'
        ],
        animation: 'pancakes'
    },
    {
        slug: 'frontend',
        title: 'Frontend Developer',
        shortDescription: 'Creating responsive, accessible, and interactive interfaces.',
        description: 'I translate designs and product requiremnets into polished frontend experiences using modern JavaScript and React technologies.',
        responsibilities: [
            'Build reusable React components',
            'Create responsive layouts',
            'Intgerate REST and GraphQL APIs',
            'Build interactive interfaces',
            'Improve accessibility',
            'Optimize frontend perfomance',
        ],
        skills: [
            'HTML',
            'CSS',
            'JavaScript',
            'TypeScript',
            'React',
            'Next.js',
            'Angular',
            'Tailwind CSS',
            'SCSS'
        ],
        animation: 'code'
    },
    {
        slug: 'ui-ux',
        title: 'UI/UX Designer',
        shortDescription: 'Designing interfaces around usability and user needs.',
        description: 'I design digital experiences from early concepts and wireframes through polished interfaces and interactive prototypes.',
        responsibilities: [
            'Create wireframes',
            'Build interactive prototypes',
            'Develop user flows',
            'Design responsive interfaces',
            'Create design systems',
            'Iterate from feedback',
        ],
        skills: [
            'Figma',
            'Adobe XD',
            'Wireframing',
            'Prototyping',
            'Design Systems',
            'Responsive Design',
            'User Research',
        ],
        animation: 'paint'
    },
    {
        slug: 'graphic-design',
        title: 'Graphic Designer',
        shortDescription: 'Creating visual identities and expressive digital graphics.',
        description: 'I create visual work combining typography, composition, branding, and digital media.',
        responsibilities: [
            'Create digital graphics',
            'Design marketing materials',
            'Develop visual identities',
            'Create social media graphics',
            'Work with typography and composition',
            'Create digital logos and icons',
        ],
        skills: [
            'Canva',
            'Figma',
            'Adobe Photoshop',
            'Adobe Illustrator',
            'Typography',
            'Brand Design',
            'Visual Design',
        ],
        animation: 'graphics'
    },
]