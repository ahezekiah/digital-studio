import type { Skill, SkillCategory } from "@/types/portfolio";

export interface SkillCategoryConfig {
    id: SkillCategory;
    label: string;
    shortLabel: string;
    icon: string;
    color: string;
}

export const skillCategories: SkillCategoryConfig[] = [
    {
        id: 'frontend',
        label: 'Frontend Development',
        shortLabel: 'Frontend',
        icon: '</>',
        color: '#818cf8',
    },
    {
        id: 'mobile',
        label: 'Mobile Development',
        shortLabel: 'Mobile',
        icon: '▯',
        color: '#34d399',
    },
    {
        id: 'desktop',
        label: 'Desktop Development',
        shortLabel: 'Desktop',
        icon: '▣',
        color: '#60a5fa',
    },
    {
        id: 'backend',
        label: 'Backend Development',
        shortLabel: 'Backend',
        icon: '{}',
        color: '#c026d3',
    },
    {
        id: 'database-cloud',
        label: 'Database & Cloud',
        shortLabel: 'Database & Cloud',
        icon: '◉',
        color: '#22d3ee',
    },
    {
        id: 'ui-ux',
        label: 'UI/UX Design',
        shortLabel: 'UI/UX',
        icon: '◇',
        color: '#f59e0b',
    },
    {
        id: 'graphic-design',
        label: 'Graphic Design',
        shortLabel: 'Graphic Design',
        icon: '✦',
        color: '#f472b6',
    },
    {
        id: 'tools',
        label: 'Tools & Workflow',
        shortLabel: 'Tools',
        icon: '⌘',
        color: '#a78bfa',
    },
];

export const skills: Skill[] = [
        {
        name: 'Angular',
        category: 'frontend',
        description: '',
        projects: [
            'flick-and-chill'
        ]
    },
    {
        name: 'Boostrap Icons',
        category: 'frontend',
        description: '',
        projects: [
            'celestial-charm'
        ]
    },
    {
        name: 'Chart.js',
        category: 'frontend',
        description: '',
        projects: [
            'tech-care',
            'digital-art-gallery'
        ]
    },
    {
        name: 'CSS',
        category: 'frontend',
        description: '',
        projects: [
            'tech-care',
            'digital-art-gallery',
            'github-user-finder',
            'focus-flow',
            'bias-board',
            'reel-reviews',
            'review-everything',
            'celestial-charm'
        ]
    },
    {
        name: 'Fetch API',
        category: 'frontend',
        description: '',
        projects: [
            'tech-care'
        ]
    },
    {
        name: 'Framer Motion',
        category: 'frontend',
        description: '',
        projects: [
            'task-flow-pro',
            'celestial-charm'
        ]
    },
    {
        name: 'GitHub REST API',
        category: 'frontend',
        description: '',
        projects: [
            'github-user-finder'
        ]
    },
    {
        name: 'Google Books API',
        category: 'frontend',
        description: '',
        projects: [
            'celestial-charm'
        ]
    },
    {
        name: 'HttpClient',
        category: 'frontend',
        description: '',
        projects: [
            'flick-and-chill'
        ]
    },
    {
        name: 'JavaScript',
        category: 'frontend',
        description: '',
        projects: [
            'tech-care',
            'digital-art-gallery',
            'github-user-finder',
            'bias-board',
            'reel-reviews',
            'task-flow-pro',
            'celestial-charm'
        ]
    },
    {
        name: 'Next.js',
        category: 'frontend',
        description: '',
        projects: [
            'bias-box',
            'bias-board',
            'reel-reviews'
        ]
    },
    {
        name: 'React',
        category: 'frontend',
        description: '',
        projects: [
            'bias-box',
            'tech-care',
            'digital-art-gallery',
            'github-user-finder',
            'focus-flow',
            'bias-board',
            'reel-reviews',
            'review-everything',
            'task-flow-pro',
            'celestial-charm'
        ]
    },
    {
        name: 'React Router',
        category: 'frontend',
        description: '',
        projects: [
            'digital-art-gallery',
            'task-flow-pro'
        ]
    },
    {
        name: 'REST API',
        category: 'frontend',
        description: '',
        projects: [
            'tech-care'
        ]
    },
    {
        name: 'RxJS',
        category: 'frontend',
        description: '',
        projects: [
            'flick-and-chill'
        ]
    },
    {
        name: 'SCSS',
        category: 'frontend',
        description: '',
        projects: [
            'flick-and-chill'
        ]
    },
    {
        name: 'Tailwind CSS',
        category: 'frontend',
        description: '',
        projects: [
            'bias-box',
            'task-flow-pro',
            'celestial-charm'
        ]
    },
    {
        name: 'TMDB API',
        category: 'frontend',
        description: '',
        projects: [
            'flick-and-chill',
            'review-everything'
        ]
    },
    {
        name: 'TypeScript',
        category: 'frontend',
        description: '',
        projects: [
            'flick-and-chill',
            'focus-flow',
            'review-everything'
        ]
    },
    // {
    //     name: '',
    //     category: 'frontend',
    //     description: '',
    //     projects: [
    //         ''
    //     ]
    // },

    {
        name: 'Andriod SDK',
        category: 'mobile',
        description: '',
        projects: [
            'unit-converter'
        ]
    },
    {
        name: 'AnimatedSwitcher',
        category: 'mobile',
        description: '',
        projects: [
            'tip-calculator'
        ]
    },
    {
        name: 'Cached Network Image',
        category: 'mobile',
        description: '',
        projects: [
            'otaku-shelf'
        ]
    },
    {
        name: 'Dart',
        category: 'mobile',
        description: '',
        projects: [
            'otaku-shelf',
            'tip-calculator'
        ]
    },
    {
        name: 'Flutter',
        category: 'mobile',
        description: '',
        projects: [
            'otaku-shelf',
            'tip-calculator'
        ]
    },
    {
        name: 'GoRouter',
        category: 'mobile',
        description: '',
        projects: [
            'otaku-shelf'
        ]
    },
    {
        name: 'HTTP',
        category: 'mobile',
        description: '',
        projects: [
            'otaku-shelf'
        ]
    },
    {
        name: 'Java',
        category: 'mobile',
        description: '',
        projects: [
            'unit-converter'
        ]
    },
    {
        name: 'Jikan APIs',
        category: 'mobile',
        description: '',
        projects: [
            'otaku-shelf'
        ]
    },
    {
        name: 'Material Design',
        category: 'mobile',
        description: '',
        projects: [
            'tip-calculator'
        ]
    },
    {
        name: 'Material Design 3',
        category: 'mobile',
        description: '',
        projects: [
            'otaku-shelf'
        ]
    },
    {
        name: 'Open Library API',
        category: 'mobile',
        description: '',
        projects: [
            'otaku-shelf'
        ]
    },
    {
        name: 'Riverpod',
        category: 'mobile',
        description: '',
        projects: [
            'otaku-shelf'
        ]
    },
    {
        name: 'SharedPreferences',
        category: 'mobile',
        description: '',
        projects: [
            'otaku-shelf'
        ]
    },
    {
        name: 'StatefulWidget',
        category: 'mobile',
        description: '',
        projects: [
            'tip-calculator'
        ]
    },
    {
        name: 'XML',
        category: 'mobile',
        description: '',
        projects: [
            'unit-converter'
        ]
    },
    // {
    //     name: '',
    //     category: 'mobile',
    //     description: '',
    //     projects: [
    //         ''
    //     ]
    // },

    {
        name: '.NET',
        category: 'desktop',
        description: '',
        projects: [
            'dnd-character-generator'
        ]
    },
    {
        name: 'C#',
        category: 'desktop',
        description: '',
        projects: [
            'dnd-character-generator'
        ]
    },
    {
        name: 'WPF',
        category: 'desktop',
        description: '',
        projects: [
            'dnd-character-generator'
        ]
    },
    {
        name: 'XAML',
        category: 'desktop',
        description: '',
        projects: [
            'dnd-character-generator'
        ]
    },
    // {
    //     name: '',
    //     category: 'desktop',
    //     description: '',
    //     projects: [
    //         ''
    //     ]
    // },

    {
        name: 'Amazon API Gateway',
        category: 'backend',
        description: '',
        projects: [
            'focus-flow'
        ]
    },
    {
        name: 'AWS Lambda',
        category: 'backend',
        description: '',
        projects: [
            'focus-flow'
        ]
    },
    {
        name: 'bcrypt',
        category: 'backend',
        description: '',
        projects: [
            'bias-board',
            'task-flow-pro',
            'celestial-charm'
        ]
    },
    {
        name: 'Express',
        category: 'backend',
        description: '',
        projects: [
            'bias-board',
            'reel-reviews',
            'review-everything',
            'task-flow-pro',
            'celestial-charm'
        ]
    },
    {
        name: 'JWT',
        category: 'backend',
        description: '',
        projects: [
            'bias-board',
            'task-flow-pro',
            'celestial-charm'
        ]
    },
    {
        name: 'Multer',
        category: 'backend',
        description: '',
        projects: [
            'task-flow-pro'
        ]
    },
    {
        name: 'Node.js',
        category: 'backend',
        description: '',
        projects: [
            'focus-flow',
            'bias-board',
            'reel-reviews',
            'review-everything',
            'task-flow-pro',
            'celestial-charm'
        ]
    },
    {
        name: 'REST API',
        category: 'backend',
        description: '',
        projects: [
            'bias-board',
            'reel-reviews',
            'celestial-charm'
        ]
    },

    // {
    //     name: '',
    //     category: 'backend',
    //     description: '',
    //     projects: [
    //         ''
    //     ]
    // },

    {
        name: 'Amazon Cognito',
        category: 'database-cloud',
        description: '',
        projects: [
            'focus-flow'
        ]
    },
    {
        name: 'Amazon DynamoDB',
        category: 'database-cloud',
        description: '',
        projects: [
            'focus-flow'
        ]
    },
    {
        name: 'Amazon S3',
        category: 'database-cloud',
        description: '',
        projects: [
            'focus-flow'
        ]
    },
        {
        name: 'AWS Amplify',
        category: 'database-cloud',
        description: '',
        projects: [
            'focus-flow',
            'reel-reviews',
            'review-everything'
        ]
    },
    {
        name: 'MongoDB',
        category: 'database-cloud',
        description: '',
        projects: [
            'review-everything',
            'celestial-charm'
        ]
    },
    {
        name: 'Mongoose',
        category: 'database-cloud',
        description: '',
        projects: [
            'review-everything',
            'celestial-charm'
        ]
    },
    {
        name: 'Netlify',
        category: 'database-cloud',
        description: '',
        projects: [
            'bias-box',
            'flick-and-chill',
            'bias-board'
        ]
    },
    {
        name: 'node-postgres',
        category: 'database-cloud',
        description: '',
        projects: [
            'bias-board'
        ]
    },
    {
        name: 'PostgreSQL',
        category: 'database-cloud',
        description: '',
        projects: [
            'bias-board',
            'review-everything',
            'task-flow-pro'
        ]
    },
    {
        name: 'Prisma ORM',
        category: 'database-cloud',
        description: '',
        projects: [
            'bias-board',
            'task-flow-pro'
        ]
    },
    {
        name: 'Render',
        category: 'database-cloud',
        description: '',
        projects: [
            'focus-flow',
            'bias-board',
            'reel-reviews',
            'review-everything',
            'task-flow-pro',
            'celestial-charm'
        ]
    },
    
    {
        name: 'Supabase',
        category: 'database-cloud',
        description: '',
        projects: [
            'reel-reviews',
            'task-flow-pro'
        ]
    },
    {
        name: 'Vercel',
        category: 'database-cloud',
        description: '',
        projects: [
            'task-flow-pro',
            'celestial-charm'
        ]
    },
    // {
    //     name: '',
    //     category: 'database-cloud',
    //     description: '',
    //     projects: [
    //         ''
    //     ]
    // },

    {
        name: 'Interactive Prototyping',
        category: 'ui-ux',
        description: '',
        projects: [
            'review-everything-wireframes',
            'book-library-mockups',
            'vibe-canvas'
        ]
    },
    {
        name: 'UI/UX Design',
        category: 'ui-ux',
        description: '',
        projects: [
            'vibe-canvas'
        ]
    },
    {
        name: 'User Flow Design',
        category: 'ui-ux',
        description: '',
        projects: [
            'review-everything-wireframes',
            'book-library-mockups'
        ]
    },
    {
        name: 'UI Mockups',
        category: 'ui-ux',
        description: '',
        projects: [
            'book-library-mockups'
        ]
    },
    {
        name: 'Wireframing',
        category: 'ui-ux',
        description: '',
        projects: [
            'review-everything-wireframes',
            'vibe-canvas'
        ]
    },
    // {
    //     name: '',
    //     category: 'ui-ux',
    //     description: '',
    //     projects: [
    //         ''
    //     ]
    // },

    {
        name: 'Blur Filters',
        category: 'graphic-design',
        description: '',
        projects: [
            'woman-in-red',
        ]
    },
    {
        name: 'Brand Identity',
        category: 'graphic-design',
        description: '',
        projects: [
            'tta-logos',
        ]
    },
    {
        name: 'Hue/Saturation',
        category: 'graphic-design',
        description: '',
        projects: [
            'woman-in-red',
        ]
    },
    {
        name: 'Layer Masks',
        category: 'graphic-design',
        description: '',
        projects: [
            'woman-in-red',
        ]
    },
    {
        name: 'Logo Design',
        category: 'graphic-design',
        description: '',
        projects: [
            'money-follows',
            'tta-logos'
        ]
    },
    {
        name: 'Motion Graphics',
        category: 'graphic-design',
        description: '',
        projects: [
            'tta-logos',
        ]
    },
    {
        name: 'Packaging Mockups',
        category: 'graphic-design',
        description: '',
        projects: [
            'money-follows',
        ]
    },
    // {
    //     name: '',
    //     category: 'graphic-design',
    //     description: '',
    //     projects: [
    //         '',
    //     ]
    // },

    {
        name: 'Adobe Illustrator',
        category: 'tools',
        description: '',
        projects: [
            'money-follows',
        ]
    },
    {
        name: 'Adobe Photoshop',
        category: 'tools',
        description: '',
        projects: [
            'money-follows',
            'woman-in-red'
        ]
    },
    {
        name: 'Adobe XD',
        category: 'tools',
        description: '',
        projects: [
            'tech-care'
        ]
    },
    {
        name: 'Canva',
        category: 'tools',
        description: '',
        projects: [
            'tta-logos',
            'celestial-charm'
        ]
    },
    {
        name: 'Docker',
        category: 'tools',
        description: '',
        projects: [
            'review-everything',
            'task-flow-pro'
        ]
    },
    {
        name: 'Figma',
        category: 'tools',
        description: '',
        projects: [
            'review-everything-wireframes',
            'book-library-mockups',
            'vibe-canvas',
            'focus-flow',
        ]
    },
    {
        name: 'Framer Motion',
        category: 'tools',
        description: '',
        projects: [
            'celestial-charm'
        ]
    },
    {
        name: 'Gradle',
        category: 'tools',
        description: '',
        projects: [
            'unit-converter'
        ]
    },
    {
        name: 'Intl',
        category: 'tools',
        description: '',
        projects: [
            'tip-calculator'
        ]
    },
    {
        name: 'Lottie',
        category: 'tools',
        description: '',
        projects: [
            'otaku-shelf'
        ]
    },
    {
        name: 'Lucide React',
        category: 'tools',
        description: '',
        projects: [
            'bias-box'
        ]
    },
    {
        name: 'Vite',
        category: 'tools',
        description: '',
        projects: [
            'tech-care',
            'digital-art-gallery',
            'github-user-finder',
            'focus-flow',
            'review-everything',
            'task-flow-pro'
        ]
    },
    // {
    //     name: '',
    //     category: 'tools',
    //     description: '',
    //     projects: [
    //         ''
    //     ]
    // },
];