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
    // Frontend Development
    {
        name: 'Angular',
        category: 'frontend',
        description: 'A component-based framework I use to build structured and scalable web applications.',
        projects: ['flick-and-chill'],
    },
    {
        name: 'Bootstrap Icons',
        category: 'frontend',
        description: 'An icon library I use to add consistent visual cues throughout application interfaces.',
        projects: ['celestial-charm'],
    },
    {
        name: 'Chart.js',
        category: 'frontend',
        description: 'A charting library I use to transform application data into responsive visualizations.',
        projects: ['tech-care', 'digital-art-gallery'],
    },
    {
        name: 'CSS',
        category: 'frontend',
        description: 'A styling language I use to create responsive layouts, themes, animations, and polished interfaces.',
        projects: [
            'tech-care',
            'digital-art-gallery',
            'github-user-finder',
            'focus-flow',
            'bias-board',
            'reel-reviews',
            'review-everything',
            'celestial-charm',
        ],
    },
    {
        name: 'Fetch API',
        category: 'frontend',
        description: 'A browser API I use to retrieve, submit, and process data from external services.',
        projects: ['tech-care'],
    },
    {
        name: 'Framer Motion',
        category: 'frontend',
        description: 'A React animation library I use to create transitions, motion effects, and interactive feedback.',
        projects: ['task-flow-pro', 'celestial-charm'],
    },
    {
        name: 'GitHub REST API',
        category: 'frontend',
        description: 'An API I use to retrieve and display public GitHub profile information.',
        projects: ['github-user-finder'],
    },
    {
        name: 'Google Books API',
        category: 'frontend',
        description: 'An API I use to retrieve book information, covers, recommendations, and purchasing links.',
        projects: ['celestial-charm'],
    },
    {
        name: 'HttpClient',
        category: 'frontend',
        description: 'Angular’s HTTP service, which I use to communicate with APIs through observable requests.',
        projects: ['flick-and-chill'],
    },
    {
        name: 'JavaScript',
        category: 'frontend',
        description: 'A programming language I use to build interactive interfaces, application logic, and data-driven features.',
        projects: [
            'tech-care',
            'digital-art-gallery',
            'github-user-finder',
            'bias-board',
            'reel-reviews',
            'task-flow-pro',
            'celestial-charm',
        ],
    },
    {
        name: 'Next.js',
        category: 'frontend',
        description: 'A React framework I use to build routed, optimized, and production-ready web applications.',
        projects: ['bias-box', 'bias-board', 'reel-reviews'],
    },
    {
        name: 'React',
        category: 'frontend',
        description: 'A component-based library I use to create reusable and interactive application interfaces.',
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
            'celestial-charm',
        ],
    },
    {
        name: 'React Router',
        category: 'frontend',
        description: 'A routing library I use to create nested, dynamic, protected, and fallback application routes.',
        projects: ['digital-art-gallery', 'task-flow-pro'],
    },
    {
        name: 'REST API Integration',
        category: 'frontend',
        description: 'The process of connecting frontend interfaces to external services and displaying returned data.',
        projects: ['tech-care'],
    },
    {
        name: 'RxJS',
        category: 'frontend',
        description: 'A reactive programming library I use to manage asynchronous data streams in Angular applications.',
        projects: ['flick-and-chill'],
    },
    {
        name: 'SCSS',
        category: 'frontend',
        description: 'A CSS preprocessor I use to organize styles with variables, nesting, and reusable rules.',
        projects: ['flick-and-chill'],
    },
    {
        name: 'Tailwind CSS',
        category: 'frontend',
        description: 'A utility-first CSS framework I use to rapidly create responsive and consistent interfaces.',
        projects: ['bias-box', 'task-flow-pro', 'celestial-charm'],
    },
    {
        name: 'TMDB API',
        category: 'frontend',
        description: 'An entertainment API I use to retrieve movies, television shows, actors, genres, and media details.',
        projects: ['flick-and-chill', 'review-everything'],
    },
    {
        name: 'TypeScript',
        category: 'frontend',
        description: 'A typed extension of JavaScript I use to create safer and more maintainable applications.',
        projects: ['flick-and-chill', 'focus-flow', 'review-everything'],
    },
    // {
    //     name: '',
    //     category: '',
    //     description: '',
    //     projects: [],
    // },


    // Mobile Development
    {
        name: 'Android SDK',
        category: 'mobile',
        description: 'A collection of Android development tools and APIs I use to build native mobile applications.',
        projects: ['unit-converter'],
    },
    {
        name: 'AnimatedSwitcher',
        category: 'mobile',
        description: 'A Flutter widget I use to animate transitions when interface content or values change.',
        projects: ['tip-calculator'],
    },
    {
        name: 'Cached Network Image',
        category: 'mobile',
        description: 'A Flutter package I use to load, cache, and display remote images efficiently.',
        projects: ['otaku-shelf'],
    },
    {
        name: 'Dart',
        category: 'mobile',
        description: 'The programming language I use to develop cross-platform Flutter applications.',
        projects: ['otaku-shelf', 'tip-calculator'],
    },
    {
        name: 'Flutter',
        category: 'mobile',
        description: 'A cross-platform framework I use to build responsive applications from a shared codebase.',
        projects: ['otaku-shelf', 'tip-calculator'],
    },
    {
        name: 'GoRouter',
        category: 'mobile',
        description: 'A Flutter routing package I use to define navigation paths and move between application screens.',
        projects: ['otaku-shelf'],
    },
    {
        name: 'HTTP',
        category: 'mobile',
        description: 'A Flutter package I use to send requests and retrieve remote API data.',
        projects: ['otaku-shelf'],
    },
    {
        name: 'Java',
        category: 'mobile',
        description: 'A programming language I use to build native Android application logic and functionality.',
        projects: ['unit-converter'],
    },
    {
        name: 'Jikan API',
        category: 'mobile',
        description: 'An anime data API I use to retrieve titles, images, ratings, and related information.',
        projects: ['otaku-shelf'],
    },
    {
        name: 'Material Design',
        category: 'mobile',
        description: 'Google’s design system, which I use to create consistent and familiar mobile interfaces.',
        projects: ['tip-calculator'],
    },
    {
        name: 'Material Design 3',
        category: 'mobile',
        description: 'The latest Material Design system, which I use for modern themes, components, and interactions.',
        projects: ['otaku-shelf'],
    },
    {
        name: 'Open Library API',
        category: 'mobile',
        description: 'A public book API I use to retrieve titles, authors, cover images, and publication information.',
        projects: ['otaku-shelf'],
    },
    {
        name: 'Riverpod',
        category: 'mobile',
        description: 'A Flutter state-management library I use to organize shared application data and preferences.',
        projects: ['otaku-shelf'],
    },
    {
        name: 'SharedPreferences',
        category: 'mobile',
        description: 'A Flutter package I use to persist lightweight settings and user preferences locally.',
        projects: ['otaku-shelf'],
    },
    {
        name: 'StatefulWidget',
        category: 'mobile',
        description: 'A Flutter widget type I use to build interfaces that respond to changing application state.',
        projects: ['tip-calculator'],
    },
    {
        name: 'XML',
        category: 'mobile',
        description: 'A markup language I use to define native Android layouts, resources, themes, and components.',
        projects: ['unit-converter'],
    },
    // {
    //     name: '',
    //     category: '',
    //     description: '',
    //     projects: [],
    // },


    // Desktop Development
    {
        name: '.NET',
        category: 'desktop',
        description: 'A development platform I use to build and run C# desktop applications.',
        projects: ['dnd-character-generator'],
    },
    {
        name: 'C#',
        category: 'desktop',
        description: 'An object-oriented language I use to build application logic, models, and desktop functionality.',
        projects: ['dnd-character-generator'],
    },
    {
        name: 'WPF',
        category: 'desktop',
        description: 'A .NET framework I use to build data-bound Windows desktop interfaces.',
        projects: ['dnd-character-generator'],
    },
    {
        name: 'XAML',
        category: 'desktop',
        description: 'A markup language I use to structure and style WPF desktop application interfaces.',
        projects: ['dnd-character-generator'],
    },
    // {
    //     name: '',
    //     category: '',
    //     description: '',
    //     projects: [],
    // },


    // Backend Development
    {
        name: 'Amazon API Gateway',
        category: 'backend',
        description: 'An AWS service I use to expose secure HTTP endpoints for serverless application features.',
        projects: ['focus-flow'],
    },
    {
        name: 'AWS Lambda',
        category: 'backend',
        description: 'A serverless computing service I use to run backend functions without managing a dedicated server.',
        projects: ['focus-flow'],
    },
    {
        name: 'bcrypt',
        category: 'backend',
        description: 'A password-hashing library I use to securely protect user credentials.',
        projects: ['bias-board', 'task-flow-pro', 'celestial-charm'],
    },
    {
        name: 'Express',
        category: 'backend',
        description: 'A Node.js framework I use to create REST APIs, middleware, routes, and backend services.',
        projects: [
            'bias-board',
            'reel-reviews',
            'review-everything',
            'task-flow-pro',
            'celestial-charm',
        ],
    },
    {
        name: 'JWT',
        category: 'backend',
        description: 'A token format I use to authenticate users and protect application routes and API endpoints.',
        projects: ['bias-board', 'task-flow-pro', 'celestial-charm'],
    },
    {
        name: 'Multer',
        category: 'backend',
        description: 'Express middleware I use to process multipart forms and uploaded files.',
        projects: ['task-flow-pro'],
    },
    {
        name: 'Node.js',
        category: 'backend',
        description: 'A JavaScript runtime I use to build APIs, server-side logic, and application services.',
        projects: [
            'focus-flow',
            'bias-board',
            'reel-reviews',
            'review-everything',
            'task-flow-pro',
            'celestial-charm',
        ],
    },
    {
        name: 'REST API Development',
        category: 'backend',
        description: 'The design and implementation of HTTP endpoints for creating, retrieving, updating, and deleting data.',
        projects: ['bias-board', 'reel-reviews', 'celestial-charm'],
    },
    // {
    //     name: '',
    //     category: '',
    //     description: '',
    //     projects: [],
    // },


    // Database and Cloud
    {
        name: 'Amazon Cognito',
        category: 'database-cloud',
        description: 'An AWS identity service I use for account registration, login, and secure user authentication.',
        projects: ['focus-flow'],
    },
    {
        name: 'Amazon DynamoDB',
        category: 'database-cloud',
        description: 'A serverless NoSQL database I use to persist application records at scale.',
        projects: ['focus-flow'],
    },
    {
        name: 'Amazon S3',
        category: 'database-cloud',
        description: 'An AWS object-storage service I use to securely store uploaded files and media.',
        projects: ['focus-flow'],
    },
    {
        name: 'AWS Amplify',
        category: 'database-cloud',
        description: 'An AWS platform I use to configure cloud services, build applications, and deploy frontend projects.',
        projects: ['focus-flow', 'reel-reviews', 'review-everything'],
    },
    {
        name: 'MongoDB',
        category: 'database-cloud',
        description: 'A document database I use to store flexible application and user-generated data.',
        projects: ['review-everything', 'celestial-charm'],
    },
    {
        name: 'Mongoose',
        category: 'database-cloud',
        description: 'A MongoDB modeling library I use to define schemas, validate data, and query collections.',
        projects: ['review-everything', 'celestial-charm'],
    },
    {
        name: 'Netlify',
        category: 'database-cloud',
        description: 'A hosting platform I use to build and deploy frontend web applications.',
        projects: ['bias-box', 'flick-and-chill', 'bias-board'],
    },
    {
        name: 'node-postgres',
        category: 'database-cloud',
        description: 'A PostgreSQL client I use to run parameterized SQL queries from Node.js applications.',
        projects: ['bias-board'],
    },
    {
        name: 'PostgreSQL',
        category: 'database-cloud',
        description: 'A relational database I use to store structured application data and model relationships.',
        projects: ['bias-board', 'review-everything', 'task-flow-pro'],
    },
    {
        name: 'Prisma ORM',
        category: 'database-cloud',
        description: 'An ORM I use to define database models, generate migrations, and query relational data.',
        projects: ['bias-board', 'task-flow-pro'],
    },
    {
        name: 'Render',
        category: 'database-cloud',
        description: 'A cloud platform I use to deploy backend services, APIs, and managed databases.',
        projects: [
            'focus-flow',
            'bias-board',
            'reel-reviews',
            'review-everything',
            'task-flow-pro',
            'celestial-charm',
        ],
    },
    {
        name: 'Supabase',
        category: 'database-cloud',
        description: 'A cloud platform I use for hosted PostgreSQL databases and persistent application data.',
        projects: ['reel-reviews', 'task-flow-pro'],
    },
    {
        name: 'Vercel',
        category: 'database-cloud',
        description: 'A deployment platform I use to host optimized React and Next.js applications.',
        projects: ['task-flow-pro', 'celestial-charm'],
    },
    // {
    //     name: '',
    //     category: '',
    //     description: '',
    //     projects: [],
    // },


    // UI/UX Design
    {
        name: 'Interactive Prototyping',
        category: 'ui-ux',
        description: 'The process of connecting interface screens to demonstrate navigation and user interactions.',
        projects: [
            'review-everything-wireframes',
            'book-library-mockups',
            'vibe-canvas',
        ],
    },
    {
        name: 'UI/UX Design',
        category: 'ui-ux',
        description: 'The design of usable, accessible, and visually consistent digital experiences.',
        projects: ['vibe-canvas'],
    },
    {
        name: 'User Flow Design',
        category: 'ui-ux',
        description: 'The process of mapping the steps users take to complete tasks within a digital product.',
        projects: ['review-everything-wireframes', 'book-library-mockups'],
    },
    {
        name: 'UI Mockups',
        category: 'ui-ux',
        description: 'Detailed interface designs that communicate layout, styling, content, and visual hierarchy.',
        projects: ['book-library-mockups'],
    },
    {
        name: 'Wireframing',
        category: 'ui-ux',
        description: 'The creation of structured interface layouts before detailed visual styling and development.',
        projects: ['review-everything-wireframes', 'vibe-canvas'],
    },
    // {
    //     name: '',
    //     category: '',
    //     description: '',
    //     projects: [],
    // },


    // Graphic Design
    {
        name: 'Blur Filters',
        category: 'graphic-design',
        description: 'Photoshop effects I use to create depth, motion, focus, and atmospheric visual treatments.',
        projects: ['woman-in-red'],
    },
    {
        name: 'Brand Identity',
        category: 'graphic-design',
        description: 'The development of consistent colors, typography, logos, and visual elements for a brand.',
        projects: ['tta-logos'],
    },
    {
        name: 'Hue/Saturation',
        category: 'graphic-design',
        description: 'A color-adjustment technique I use to refine tone, mood, and visual consistency.',
        projects: ['woman-in-red'],
    },
    {
        name: 'Layer Masks',
        category: 'graphic-design',
        description: 'A nondestructive editing technique I use to isolate subjects and blend images together.',
        projects: ['woman-in-red'],
    },
    {
        name: 'Logo Design',
        category: 'graphic-design',
        description: 'The creation of recognizable visual marks that communicate a brand’s identity and personality.',
        projects: ['money-follows', 'tta-logos'],
    },
    {
        name: 'Motion Graphics',
        category: 'graphic-design',
        description: 'Animated visual content I use to bring branding and digital graphics to life.',
        projects: ['tta-logos'],
    },
    {
        name: 'Packaging Mockups',
        category: 'graphic-design',
        description: 'Realistic presentations that demonstrate how branding appears on physical product packaging.',
        projects: ['money-follows'],
    },
    // {
    //     name: '',
    //     category: '',
    //     description: '',
    //     projects: [],
    // },


    // Tools
    {
        name: 'Adobe Illustrator',
        category: 'tools',
        description: 'A vector-design application I use to create logos, illustrations, and scalable brand assets.',
        projects: ['money-follows'],
    },
    {
        name: 'Adobe Photoshop',
        category: 'tools',
        description: 'An image-editing application I use for photo manipulation, compositing, and digital graphics.',
        projects: ['money-follows', 'woman-in-red'],
    },
    {
        name: 'Adobe XD',
        category: 'tools',
        description: 'An interface-design tool I use to review and translate digital mockups into working applications.',
        projects: ['tech-care'],
    },
    {
        name: 'Canva',
        category: 'tools',
        description: 'A visual-design platform I use to create branding, logos, presentations, and marketing assets.',
        projects: ['tta-logos', 'celestial-charm'],
    },
    {
        name: 'Docker',
        category: 'tools',
        description: 'A containerization platform I use to create consistent application and database environments.',
        projects: ['review-everything', 'task-flow-pro'],
    },
    {
        name: 'Figma',
        category: 'tools',
        description: 'A collaborative design tool I use to create wireframes, mockups, prototypes, and interface systems.',
        projects: [
            'review-everything-wireframes',
            'book-library-mockups',
            'vibe-canvas',
            'focus-flow',
        ],
    },
    {
        name: 'Framer',
        category: 'tools',
        description: 'A visual web-design and prototyping platform I use to create interactive website concepts.',
        projects: ['celestial-charm'],
    },
    {
        name: 'Gradle',
        category: 'tools',
        description: 'A build system I use to manage dependencies and compile native Android applications.',
        projects: ['unit-converter'],
    },
    {
        name: 'Intl',
        category: 'tools',
        description: 'A Dart package I use to format currency values and other locale-aware application data.',
        projects: ['tip-calculator'],
    },
    {
        name: 'Lottie',
        category: 'tools',
        description: 'An animation library I use to display lightweight motion graphics in Flutter applications.',
        projects: ['otaku-shelf'],
    },
    {
        name: 'Lucide React',
        category: 'tools',
        description: 'A React icon library I use to add lightweight and visually consistent interface icons.',
        projects: ['bias-box'],
    },
    {
        name: 'Vite',
        category: 'tools',
        description: 'A frontend build tool I use for fast development servers and optimized production builds.',
        projects: [
            'tech-care',
            'digital-art-gallery',
            'github-user-finder',
            'focus-flow',
            'review-everything',
            'task-flow-pro',
        ],
    },
    // {
    //     name: '',
    //     category: '',
    //     description: '',
    //     projects: [],
    // },
];