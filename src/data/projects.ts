import type { Project } from '@/types/portfolio';

export const projects: Project[] = [
    {
        slug: 'celestial-charm',
        title: 'Celestial Charm',
        subtitle: 'A full-stack fandom-inspired e-commerce and personalization platform',
        roles: [
            'full-stack',
        ],
        period: 'March 2025 - September 2025',
        duration: '6 Months',
        description: 'Celestial Charm is a full-stack e-commerce and personalization platform inspired by K-pop, anime, fashion, beauty, books, and fandom culture. Users can explore themed products, create an account, complete quizzes, earn virtual gems, manage a cart and wishlist, purchase products, and view their inventory from a personalized dashboard.',
        responsibilities: [
            'Designed and developed a responsive React storefront and personalized user dashboard',
            'Built Express REST APIs for authentication, users, products, quizzes, reviews, and store operations',
            'Created MongoDB and Mongoose data models for users, products, quiz results, gem bundles, and reviews',
            'Implemented JWT authentication, protected routes, password hashing, cart checkout, wishlists, and virtual currency',
        ],
        impact: [
            'Delivered an end-to-end shopping experience across K-pop, anime, fashion, fragrance, and jewelry collections',
            'Created knowledge and personality quizzes with saved results, scoring, and virtual gem rewards',
            'Integrated Google Books to provide genre-based book recommendations and purchasing links',
            'Deployed the React frontend through Vercel and the Express API through Render',
        ],
        technologies: [
            'React 19',
            'Vite',
            'JavaScript',
            'Tailwind CSS',
            'Bootstrap Icons',
            'Node.js',
            'Express',
            'MongoDB',
            'Mongoose',
            'REST API',
            'Google Books API',
            'JWT',
            'bcrypt',
            'Vercel',
            'Render',
            'Canva',
            'Framer Motion',
            'Git'
        ],
        color: "#c026d3",
        accentColor: "#818cf8",
        thumbnail: '/projects/celestial-charm/Logo.png',
        screenshots: [
            '/projects/celestial-charm/celestial-charm-logo.png',
            '/projects/celestial-charm/LandingPage.png',
            '/projects/celestial-charm/Kpop.png',
            '/projects/celestial-charm/Anime.png',
            '/projects/celestial-charm/Dashboard.png',
            '/projects/celestial-charm/Books.png',
            '/projects/celestial-charm/Shop.png',
            '/projects/celestial-charm/Fashion.png',
            '/projects/celestial-charm/Personal.png',
            '/projects/celestial-charm/Cart.png',
            '/projects/celestial-charm/Wishlist.png',
            '/projects/celestial-charm/Quizzes.png',
            '/projects/celestial-charm/Results.png',
            '/projects/celestial-charm/GemShop.png',
            '/projects/celestial-charm/Inventory.png',
        ],
        links: [
            {
                label: 'View GitHub Repository',
                url: 'https://github.com/ahezekiah/Celestial-Charm.git',
                type: 'github',
            },
            {
                label: 'View Live Website',
                url: 'https://celestial-charm.vercel.app',
                type: 'live',
            },
        ],
        milestones: [
            {
                label: 'Account System',
                time: 'Week 1',
                description:
                    'Built account recovery, forgot-password functionality, password visibility controls, and core authentication features.',
            },
            {
                label: 'Quiz Experience',
                time: 'Week 2',
                description:
                    'Created the quiz pages and improved authenticated navigation and dashboard behavior.',
            },
            {
                label: 'Profiles and Virtual Gems',
                time: 'Week 3',
                description:
                    'Added profile personalization, quiz data, user gem balances, and the ability to use gems for purchases.',
            },
            {
                label: 'Gem Store and Inventory',
                time: 'Weeks 4–5',
                description:
                    'Developed quiz difficulty levels, gem bundles, gem purchases, product checkout, and purchased-item inventory.',
            },
            {
                label: 'Reviews and Communication',
                time: 'Weeks 6-7',
                description:
                    'Created the public reviews experience and began developing contact and user-submitted review features.',
            },
            {
                label: 'Deployment',
                time: 'Week 8',
                description:
                    'Deployed the React frontend through Vercel, the Express backend through Render, and prepared a desktop version of the application.',
            },
            {
                label: 'Responsive Design and Content',
                time: 'Week 9',
                description:
                    'Worked on responsive layouts, expanded product collections, and refined quiz and gem-bundle content.',
            },
            {
                label: 'Presentation and Final Touches',
                time: 'Week 10',
                description:
                    'Completed final styling checks, tested mobile and desktop layouts, and prepared the capstone presentation.',
            },
        ],
    },
    {
        slug: 'bias-board',
        title: 'Bias Board',
        subtitle: 'A full-stack K-pop idol discovery and bias-tracking platform',
        roles: [
            'full-stack',
        ],
        period: 'August 2026',
        duration: '2 Weeks',
        description: 'BiasBoard is a full-stack K-pop discovery application where visitors can explore detailed idol profiles and registered users can create a personalized bias list. Users can rank idols from 1–10, write notes, update their rankings, and manage their favorite lineup through a private dashboard.',
        responsibilities: [
            'Designed and developed a responsive Next.js interface with public idol pages, authentication screens, and personalized dashboards',
            'Built an Express REST API for accounts, idol profiles, favorites, rankings, notes, and administrator operations',
            'Designed a relational PostgreSQL database containing users, idols, and favorites with foreign-key relationships',
            'Implemented JWT authentication, bcrypt password hashing, protected endpoints, and role-based administrator access',
        ],
        impact: [
            'Delivered a complete full-stack application within a two-week development schedule',
            'Created a searchable catalog containing 50 detailed K-pop idol profiles across multiple groups and generations',
            'Allowed users to build, rank, edit, and manage personal bias collections with private notes',
            'Created an administrator dashboard with protected idol creation, editing, searching, and deletion controls',
        ],
        technologies: [
            'Next.js 16',
            'React 19',
            'JavaScript',
            'Node.js',
            'Express',
            'REST API',
            'Prisma',
            'PostgreSQL',
            'node-postgres',
            'JWT',
            'bcrypt',
            'Render',
            'Netlify'
        ],
        color: "#c026d3",
        accentColor: "#818cf8",
        thumbnail: '/projects/bias-board/Landing.png',
        screenshots: [
            '/projects/bias-board/Landing.png',
            '/projects/bias-board/Idols.png',
            '/projects/bias-board/Details.png',
            '/projects/bias-board/Filter.png',
            '/projects/bias-board/Dashboard.png',
            '/projects/bias-board/AdminDash.png',
        ],
        links: [
            {
                label: 'View GitHub Repository',
                url: 'https://github.com/ahezekiah/Bias-Board',
                type: 'github',
            },
            {
                label: 'View Live Website',
                url: 'https://bias-board.netlify.app',
                type: 'live',
            },
        ],
        milestones: [
            {
                label: 'Project Foundation',
                time: 'Days 1–3',
                description:
                    'Planned the application architecture, created the Next.js and Express projects, and designed the PostgreSQL users, idols, and favorites tables.',
            },
            {
                label: 'Authentication and Idol Discovery',
                time: 'Days 4–6',
                description:
                    'Implemented registration, login, password hashing, JWT authentication, the public idol catalog, search, and dynamic profile pages.',
            },
            {
                label: 'Personal Bias Dashboard',
                time: 'Days 7–10',
                description:
                    'Created protected favorite endpoints and a user dashboard for adding, ranking, editing, and removing idols from personal bias lists.',
            },
            {
                label: 'Administration Tools',
                time: 'Days 11–12',
                description:
                    'Added role-based access and an administrator dashboard for creating, searching, editing, and deleting idol profiles.',
            },
            {
                label: 'Testing and Deployment',
                time: 'Days 13–14',
                description:
                    'Improved responsive styling, tested frontend and backend workflows, fixed integration issues, and prepared the application for portfolio deployment.',
            },
        ],
    },
    {
        slug: 'bias-box',
        title: 'Bias Box',
        subtitle: 'A responsive K-pop subscription box website',
        roles: [
            'frontend',
        ],
        period: 'July 2026',
        duration: '1 Week',
        description: 'BiasBox is a responsive promotional website for a fictional monthly K-pop subscription box service. Visitors can explore themed collectibles, compare three subscription plans, learn about the brand, and view contact and customer-support information through a concert-inspired interface.',
        responsibilities: [
            'Designed and developed five responsive pages using the Next.js App Router',
            'Created reusable header and footer components shared across the website',
            'Built subscription plan cards, product displays, calls to action, and a styled contact form',
            'Developed a consistent K-pop-inspired visual system using Tailwind CSS gradients, glass effects, icons, and responsive layouts',
        ],
        impact: [
            'Completed a polished multi-page frontend project within one week',
            'Created three clearly differentiated subscription tiers for different types of K-pop collectors',
            'Showcased six collectible categories through reusable data-driven product cards',
            'Delivered responsive layouts optimized for mobile, tablet, and desktop screens',
        ],
        technologies: [
            'Next.js 16',
            'React 19',
            'Tailwind CSS 4',
            'Lucide React',
        ],
        color: "#818cf8",
        accentColor: "#c026d3",
        thumbnail: '/projects/bias-box/Landing.png',
        screenshots: [
            '/projects/bias-box/Landing.png',
            '/projects/bias-box/Hero.png',
            '/projects/bias-box/Inside.png',
            '/projects/bias-box/Concept.png',
            '/projects/bias-box/Plans.png',
            '/projects/bias-box/FAQ.png',
            '/projects/bias-box/Contact.png',
            '/projects/bias-box/Team.png',
            '/projects/bias-box/About.png',
        ],
        links: [
            {
                label: 'View GitHub Repository',
                url: 'https://github.com/ahezekiah/bias-box',
                type: 'github',
            },
            {
                label: 'View Live Website',
                url: 'https://bias-box.netlify.app/',
                type: 'live',
            },
        ],
        milestones: [
            {
                label: 'Concept and Project Setup',
                time: 'Day 1',
                description:
                    'Defined the BiasBox subscription concept, selected the visual direction, and configured the Next.js and Tailwind CSS project.',
            },
            {
                label: 'Homepage and Shared Layout',
                time: 'Days 2–3',
                description:
                    'Created the homepage, responsive navigation, reusable footer, hero section, feature cards, and calls to action.',
            },
            {
                label: 'Products and Subscription Plans',
                time: 'Days 4–5',
                description:
                    'Built the collectible showcase and three subscription tiers: Trainee, Idol, and All-Star.',
            },
            {
                label: 'Brand and Contact Pages',
                time: 'Day 6',
                description:
                    'Created the About page, brand mission sections, company values, support information, and styled contact form.',
            },
            {
                label: 'Responsive Design and Final Polish',
                time: 'Day 7',
                description:
                    'Refined responsive layouts, gradients, imagery, hover interactions, typography, and overall visual consistency.',
            },
        ],
    },
    {
        slug: 'flick-and-chill',
        title: 'Flick & Chill',
        subtitle: 'An Angular movie and television discovery application',
        roles: [
            'frontend',
        ],
        period: 'February 2025 – March 2025',
        duration: '1 Month',
        description: 'Flick & Chill is an Angular entertainment discovery application powered by The Movie Database API. Users can browse trending and popular movies and television shows, search for titles, explore genres, discover actors, watch trailers, and find streaming, rental, and purchase providers.',
        responsibilities: [
            'Developed reusable Angular components for movies, television shows, actors, genres, trailers, search results, and media details',
            'Integrated the TMDB API using Angular HttpClient services and RxJS observables',
            'Created dynamic routes for movies, shows, actors, genres, and reusable media detail pages',
            'Implemented responsive SCSS styling, embedded YouTube trailers, watch-provider data, and Angular server-side rendering',
        ],
        impact: [
            'Created a centralized discovery experience for movies, television shows, actors, genres, and trailers',
            'Connected multiple TMDB endpoints to provide current entertainment information and imagery',
            'Enabled users to compare streaming, rental, and purchasing availability for selected titles',
            'Delivered a responsive Angular application with 13 routes and dynamic detail pages within one month',
        ],
        technologies: [
            'Angular 19',
            'TypeScript',
            'SCSS',
            'RxJS',
            'HttpClient',
            'TMDB API',
        ],
        color: "#818cf8",
        accentColor: "#c026d3",
        thumbnail: '/projects/flick-and-chill/Landing.png',
        screenshots: [
            '/projects/flick-and-chill/Landing.png',
            '/projects/flick-and-chill/Movies.png',
            '/projects/flick-and-chill/TV.png',
            '/projects/flick-and-chill/Genres.png',
            '/projects/flick-and-chill/Trailers.png',
            '/projects/flick-and-chill/Actors.png',
            '/projects/flick-and-chill/Search.png',
            '/projects/flick-and-chill/Drama.png',
            '/projects/flick-and-chill/Details.png',
        ],
        links: [
            {
                label: 'View GitHub Repository',
                url: 'https://github.com/ahezekiah/Flick-and-Chill',
                type: 'github',
            },
            {
                label: 'View Live Website',
                url: 'https://flick-and-chill.netlify.app/',
                type: 'live',
            },
        ],

        milestones: [
            {
                label: 'Angular Foundation',
                time: 'Week 1',
                description:
                    'Set up the Angular application, reusable navigation, routing structure, SCSS design system, and initial movie and television components.',
            },
            {
                label: 'TMDB API Integration',
                time: 'Week 2',
                description:
                    'Created Angular services that retrieve trending titles, popular content, media details, posters, genres, videos, credits, and watch providers from TMDB.',
            },
            {
                label: 'Search and Discovery',
                time: 'Week 3',
                description:
                    'Added combined movie and TV search, genre browsing, genre result pages, popular actors, person profiles, and entertainment credits.',
            },
            {
                label: 'Media Details and Final Polish',
                time: 'Week 4',
                description:
                    'Completed movie and TV detail pages, embedded YouTube trailers, cast and crew sections, season information, responsive layouts, and server-side rendering support.',
            },
        ],
    },
    {
        slug: 'woman-in-red',
        title: 'Woman In Red',
        subtitle: 'An experimental Photoshop photo-manipulation series',
        roles: [
            'graphic-design',
        ],
        period: 'July 2023',
        duration: '2 Days',
        description: 'Woman In Red is a digital editing project featuring a woman in a red dress placed into multiple visual environments. The series explores how color adjustments, background changes, bitmap conversion, and blur effects can transform the mood and appearance of the same subject.',
        responsibilities: [
            'Removed and isolated the subject from her original background using Photoshop selection and masking tools',
            'Placed the subject into multiple backgrounds while maintaining a clear and consistent focal point',
            'Applied Bitmap, Radial Blur, Motion Blur, Gaussian Blur, and Hue/Saturation effects',
            'Exported a collection of before-and-after compositions demonstrating each editing technique',
        ],
        impact: [
            'Created multiple visually distinct compositions from one source image',
            'Demonstrated practical knowledge of Photoshop selections, masks, layers, filters, and color adjustments',
            'Explored how motion, texture, color, and depth can change the mood of an image',
            'Completed the full editing and export process within a two-day creative sprint',
        ],
        technologies: [
            'Adobe Photoshop',
            'Layer Masks',
            'Blur Filters',
            'Hue/Saturation',
        ],
        color: "#f472b6",
        accentColor: "#c026d3",
        thumbnail: '/projects/woman-in-red/woman-in-red.jpg',
        screenshots: [
            '/projects/woman-in-red/Woman-In-Red-DED.png',
            '/projects/woman-in-red/Background-Woman-In-Red-DED.png',
            '/projects/woman-in-red/Bitmap-Woman-In-Red-DED.png',
            '/projects/woman-in-red/Bitmap-DED.png',
            '/projects/woman-in-red/Gaussian-Blur-Woman-In-Red-DED.png',
            '/projects/woman-in-red/Gaussian-Blur-DED.png',
            '/projects/woman-in-red/Motion-Blur-Woman-In-Red-DED.png',
            '/projects/woman-in-red/Motion-Blur-DED.png',
            '/projects/woman-in-red/Radial-Blur-Woman-In-Red-DED.png',
            '/projects/woman-in-red/Radial-Blur-DED.png',
            '/projects/woman-in-red/Hue-Saturation-Woman-In-Red-DED.png',
            '/projects/woman-in-red/Hue-Saturation-DED.png',
        ],
        links: [],
        milestones: [
            {
                label: 'Subject Preparation',
                time: 'Day 1',
                description:
                    'Selected the source photography, isolated the woman from the original image, and prepared the layers and backgrounds for editing.',
            },
            {
                label: 'Visual Experimentation',
                time: 'Day 1',
                description:
                    'Tested background combinations, Bitmap conversion, and Hue/Saturation adjustments to establish distinct visual styles.',
            },
            {
                label: 'Blur and Motion Effects',
                time: 'Day 2',
                description:
                    'Applied Radial Blur, Motion Blur, and Gaussian Blur techniques to explore movement, focus, depth, and atmosphere.',
            },
            {
                label: 'Final Export',
                time: 'Day 2',
                description:
                    'Reviewed the compositions, refined their visual consistency, and exported the completed before-and-after image series.',
            },
        ],
    },
    {
        slug: 'review-everything-wireframes',
        title: 'Review Everything Wireframes',
        subtitle: 'UX wireframes and interactive prototype for a movie review platform',
        roles: [
            'ui-ux',
        ],
        period: 'April 2025',
        duration: '2 Weeks',
        description:
            'Review Everything Wireframes is the UX foundation for the full Review Everything movie review application. The wireframes define how users discover movies, filter content, view movie details, create accounts, publish reviews, and engage with reviews from other users. This prototype was created before development to establish the application’s structure, navigation, and core user experience.',
        responsibilities: [
            'Planned the information architecture and navigation flow for the complete movie review platform',
            'Designed wireframes for movie discovery, filtering, authentication, movie details, and community reviews',
            'Created overlay cards and interactive states to demonstrate how users access additional content',
            'Built a clickable Figma prototype to guide the development of the final Review Everything application',
        ],
        impact: [
            'Established a clear design blueprint before development of the full application began',
            'Mapped the user journey from discovering a movie to submitting and interacting with reviews',
            'Defined reusable page structures and overlay patterns for a consistent user experience',
            'Reduced development uncertainty by documenting the platform’s primary screens and interactions',
        ],
        technologies: [
            'Figma',
            'Wireframing',
            'Interactive Prototyping',
            'User Flow Design',
        ],
        color: "#f59e0b",
        accentColor: "#f472b6",
        thumbnail: '/projects/review-everything-wireframes/Landing-Page-RE.png',
        screenshots: [
            '/projects/review-everything-wireframes/Landing-Page-RE.png',
            '/projects/review-everything-wireframes/Landing-Page-Overlay-Card-RE.png',
            '/projects/review-everything-wireframes/Filter-Page-RE.png',
            '/projects/review-everything-wireframes/Filter-Page-Overlay-RE.png',
            '/projects/review-everything-wireframes/Movies-Page-RE.png',
            '/projects/review-everything-wireframes/Movies-Page-Overlay-Card-RE.png',
            '/projects/review-everything-wireframes/Movie-Details-Page-RE.png',
            '/projects/review-everything-wireframes/Movie-Details-Page-Overlay-Card-RE.png',
            '/projects/review-everything-wireframes/Reviews-Page-RE.png',
            '/projects/review-everything-wireframes/Reviews-Page-Overlay-Card-RE.png',
            '/projects/review-everything-wireframes/Register-Page-RE.png',
            '/projects/review-everything-wireframes/Login-Page-RE.png',
        ],
        links: [
            {
                label: 'View Interactive Figma Prototype',
                url: 'https://www.figma.com/proto/xD02ox77DXUwLdgA8o4mca/Review-Everything-Prototype-Wireframes?node-id=0-1&t=Xa6wp3vx5PqucP4z-1',
                type: 'figma',
            },
        ],
        milestones: [
            {
                label: 'Research and User Flow Planning',
                time: 'Days 1–3',
                description:
                    'Defined the platform’s goals, primary users, page hierarchy, navigation, and movie discovery and review workflows.',
            },
            {
                label: 'Core Page Wireframes',
                time: 'Days 4–7',
                description:
                    'Designed the landing, filtering, movie listing, movie details, reviews, registration, and login screens.',
            },
            {
                label: 'Interactions and Overlay States',
                time: 'Days 8–11',
                description:
                    'Created overlay cards and interaction states for previewing movies, filtering content, and accessing review information.',
            },
            {
                label: 'Prototype and Developer Handoff',
                time: 'Days 12–14',
                description:
                    'Connected the screens into an interactive Figma prototype and finalized the wireframes as a blueprint for the full Review Everything project.',
            },
        ],
    },
    {
        slug: 'review-everything',
        title: 'Review Everything',
        subtitle: 'A full-stack movie discovery and community review platform',
        roles: [
            'full-stack',
        ],
        period: 'April 2026 - June 2026',
        duration: '3 Months',
        description: 'Review Everything is a full-stack movie discovery and review platform developed from the original Figma wireframes. Users can discover trending movies, search for movies and actors, explore detailed profiles, publish star-rated reviews, like reviews, add comments, and browse community opinions. Movie data comes from TMDB, while user-generated reviews are managed through a custom Express API and stored in MongoDB.',
        responsibilities: [
            'Translated the original Review Everything Figma wireframes into a responsive React and TypeScript application',
            'Integrated the TMDB API for trending movies, genre discovery, movie details, actor biographies, filmographies, and search',
            'Built Express REST endpoints and MongoDB models for creating, retrieving, editing, deleting, liking, and commenting on reviews',
            'Configured Docker services, database seeders, API tests, environment variables, and AWS Amplify frontend deployment',
        ],
        impact: [
            'Turned a two-week UX prototype into a working full-stack application with seven primary routes',
            'Combined live TMDB content with independently stored community reviews and social interactions',
            'Created a complete review workflow with star ratings, likes, comments, editing, and deletion support',
            'Delivered a responsive production build deployed through AWS Amplify',
        ],
        technologies: [
            'React 19',
            'TypeScript',
            'Node.js',
            'Express',
            'MongoDB',
            'Mongoose',
            'PostgreSQL',
            'TMDB API',
            'Docker',
            'AWS Amplify',
            'Render'
        ],
        color: "#c026d3",
        accentColor: "#818cf8",
        thumbnail: '/projects/review-everything/Landing.png',
        screenshots: [
            '/projects/review-everything/Landing.png',
            '/projects/review-everything/Trending.png',
            '/projects/review-everything/Movies.png',
            '/projects/review-everything/Genre.png',
            '/projects/review-everything/AllReviews.png',
            '/projects/review-everything/Profile.png',
            '/projects/review-everything/MovieDetail.png',
            '/projects/review-everything/ReviewBox.png',
            '/projects/review-everything/Others.png',
        ],
        links: [
            {
                label: 'View GitHub Repository',
                url: 'https://github.com/ahezekiah/ReviewEverything',
                type: 'github',
            },
            {
                label: 'View Live Website',
                url: 'https://prod.dec7fqilt3w7.amplifyapp.com',
                type: 'live',
            },
        ],
        milestones: [
            {
                label: 'Design-to-Code Foundation',
                time: 'April 2026',
                description:
                    'Translated the Figma wireframes into reusable React components, configured routing, and established the responsive neon-inspired visual system.',
            },
            {
                label: 'Movie and Actor Discovery',
                time: 'April–May 2026',
                description:
                    'Integrated TMDB to support trending content, genre collections, movie and actor searches, movie details, biographies, and filmographies.',
            },
            {
                label: 'Community Review System',
                time: 'May 2026',
                description:
                    'Built the Express and MongoDB review system with star ratings, review creation, community browsing, likes, comments, updates, and deletion endpoints.',
            },
            {
                label: 'Infrastructure and Testing',
                time: 'May–June 2026',
                description:
                    'Configured Docker Compose, MongoDB and PostgreSQL services, database seeders, Adminer, environment configuration, and Jest API tests.',
            },
            {
                label: 'Production Deployment',
                time: 'June 2026',
                description:
                    'Completed responsive testing, created the production build, and deployed the frontend through AWS Amplify.',
            },
        ],
    },
    {
        slug: 'otaku-shelf',
        title: 'Otaku Shelf',
        subtitle: 'Flutter mobile application for discovering, exploring, and saving manga.',
        roles: [
            'mobile-frontend',
        ],
        period: 'August 2025 - September 2025',
        duration: '2 Weeks',
        description: 'Otaku Shelf is a cross-platform Flutter application for discovering and exploring manga. Users can search for titles, open detailed manga pages, save favorites, write personal reviews, and switch between light and dark themes. Favorites, reviews, and theme preferences are stored locally with SharedPreferences, so the app does not require a user account, backend server, or database.',
        responsibilities: [
            'Developed a cross-platform mobile interface with Flutter, Dart, and Material 3',
            'Integrated the Open Library API for manga search and content discovery',
            'Implemented Riverpod state management and SharedPreferences persistence for favorites, reviews, and theme settings',
            'Created reusable content cards, manga detail pages, navigation, loading states, error handling, and light and dark themes',
        ],
        impact: [
            'Created a focused manga discovery experience for mobile users',
            'Allowed users to save manga favorites and personal reviews without creating an account',
            'Created locally persistent preferences and saved content that remain available after restarting the application',
            'Built a reusable Flutter codebase with responsive interfaces and cross-platform support',
        ],
        technologies: [
            'Flutter',
            'Dart',
            'Riverpod',
            'GoRouter',
            'SharedPreferences',
            'Material 3',
            'Open Library API',
            'Jikan APIs',
            'HTTP',
            'Cached Network Image',
            'Lottie'
        ],
        color: "#34d399",
        accentColor: "#818cf8",
        thumbnail: '/projects/otaku-shelf/Splash.png',
        screenshots: [
            '/projects/otaku-shelf/Splash-Page.png',
            '/projects/otaku-shelf/Dashboard-Page.png',
            '/projects/otaku-shelf/Detail-Page.png',
            '/projects/otaku-shelf/Results-Page.png',
            '/projects/otaku-shelf/Favorites-Page.png',
            '/projects/otaku-shelf/Settings-Page.png',
        ],
        links: [
            {
                label: 'View GitHub Repository',
                url: 'https://github.com/ahezekiah/otaku-shelf',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: 'Application Foundation',
                time: 'Days 1–3',
                description:
                    'Configured the Flutter project, Material 3 themes, animated splash screen, GoRouter navigation, Riverpod state management, and reusable interface components.',
            },
            {
                label: 'Manga Discovery',
                time: 'Days 4–6',
                description:
                    'Integrated Open Library search for manga discovery with network images, loading states, search results, and reusable content cards.',
            },
            {
                label: 'Details and Favorites',
                time: 'Days 7–10',
                description:
                    'Created manga detail pages and implemented locally persisted favorites and personal reviews using Riverpod and SharedPreferences.',
            },
            {
                label: 'Settings and Final Polish',
                time: 'Days 11–14',
                description:
                    'Added light and dark themes, settings controls, responsive layouts, error handling, animations, and final Android testing',
            },
        ],
    },
    {
        slug: 'tip-calculator',
        title: 'Tip Calculator',
        subtitle: 'Cross-platform Flutter application for instantly calculating a 15% tip and final bill total.',
        roles: [
            'mobile-frontend',
        ],
        period: 'August 2025',
        duration: '2 Days',
        description: 'Tip Calculator is a cross-platform Flutter application that provides a simple way to calculate a tip and final bill total. Users enter their bill amount and the application instantly calculates a fixed 15% tip and grand total as the input changes. The interface includes animated result updates, currency formatting, a reset option, and a responsive Material Design layout.',
        responsibilities: [
            'Developed the calculator interface and application logic using Flutter and Dart',
            'Implemented real-time bill, tip, and grand total calculations using StatefulWidget state updates',
            'Added currency formatting with the intl package and animated result transitions with AnimatedSwitcher',
            'Created a responsive Material Design interface with user input handling, reset functionality, and a teal-to-blue gradient',
        ],
        impact: [
            'Provided instant tip and grand total calculations as users enter a bill amount',
            'Created a simple mobile experience that requires no account, backend, database, or internet connection',
            'Improved result readability with automatic currency formatting and animated value updates',
            'Built the application from a single Flutter codebase with support for mobile, web, and desktop platforms',
        ],
        technologies: [
            'Flutter',
            'Dart',
            'Material Design',
            'StatefulWidget',
            'AnimatedSwitcher',
            'Intl',
        ],
        color: "#34d399",
        accentColor: "#818cf8",
        thumbnail: '/projects/tip-calculator/Landing.png',
        screenshots: [
            '/projects/tip-calculator/LandingPage.png',
            '/projects/tip-calculator/100-Amount.png',
            '/projects/tip-calculator/1000-Amount.png',
        ],
        links: [
            {
                label: 'View GitHub Repository',
                url: 'https://github.com/ahezekiah/Tip-Calculator',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: 'Application Foundation',
                time: 'Day 1',
                description:
                    'Created the Flutter application structure, calculator screen, bill input field, Material Design interface, and teal-to-blue visual theme.',
            },
            {
                label: 'Calculation Logic',
                time: 'Day 1',
                description:
                    'Implemented real-time bill parsing, fixed 15% tip calculations, grand total calculations, and currency formatting using the intl package.',
            },
            {
                label: 'Interaction and Animation',
                time: 'Day 2',
                description:
                    'Added animated result transitions with AnimatedSwitcher and implemented the reset functionality for quickly clearing the calculator.',
            },
            {
                label: 'Final Polish',
                time: 'Day 2',
                description:
                    'Refined the responsive layout, typography, input styling, result presentation, and overall Flutter user experience.',
            },
        ],
    },
    {
        slug: 'money-follows',
        title: 'Money Follows',
        subtitle: 'Luxury fragrance branding and packaging design',
        roles: [
            'graphic-design'
        ],
        period: 'August 2023',
        duration: '1 Week',
        description: 'Money Follows is a luxury fragrance branding project developed around themes of ambition, confidence, and exclusivity. The project includes a distinctive visual identity, perfume packaging, promotional materials, and realistic product mockups designed to position the fragrance as a premium lifestyle product.',
        responsibilities: [
            'Developed the fragrance brand concept, visual direction, color palette, and overall luxury aesthetic',
            'Created the Money Follows logo using elegant typography and refined graphic elements',
            'Designed perfume packaging and promotional materials with consistent brand placement',
            'Produced realistic product mockups to demonstrate how the identity would appear in advertising and retail settings',
        ],
        impact: [
            'Created a cohesive brand identity that communicates luxury, ambition, and exclusivity',
            'Established a consistent visual system across the logo, packaging, and marketing materials',
            'Demonstrated how the fragrance could be positioned against other premium products in a competitive market',
            'Completed the concept, design, mockup, and presentation process within one week',
        ],
        technologies: [
            'Adobe Photoshop',
            'Adobe Illustrator',
            'Logo Design',
            'Packaging Mockups',
        ],
        color: "#f472b6",
        accentColor: "#c026d3",
        thumbnail: '/projects/money-follows/Logo-MF.png',
        screenshots: [
            '/projects/money-follows/Logo-Mockup-MF.png',
            '/projects/money-follows/Logo-MF.png',
            '/projects/money-follows/Banner-Mockup-MF.png',
            '/projects/money-follows/Banner-Design-MF.png',
            '/projects/money-follows/Billboard-Mockup-MF.png',
            '/projects/money-follows/Billboard-Design-MF.png',
            '/projects/money-follows/Flyer-Mockup-MF.png',
            '/projects/money-follows/Flyer-Design-MF.png',
        ],
        links: [],
        milestones: [
            {
                label: 'Brand Concept',
                time: 'Days 1–2',
                description:
                    'Defined the target audience, luxury market position, brand personality, visual references, and creative direction for Money Follows.',
            },
            {
                label: 'Logo and Visual Identity',
                time: 'Days 3–4',
                description:
                    'Designed the logo, selected the typography and color palette, and established the core visual language.',
            },
            {
                label: 'Packaging and Mockups',
                time: 'Days 5–6',
                description:
                    'Applied the brand identity to perfume packaging and created realistic product mockups in Photoshop.',
            },
            {
                label: 'Marketing and Final Presentation',
                time: 'Day 7',
                description:
                    'Created promotional materials, refined the final compositions, and prepared the completed branding presentation.',
            },
        ],
    },
    {
        slug: 'tta-logos',
        title: 'Table Top Archive Logos',
        subtitle: 'A colorful, adaptable logo system for a tabletop gaming resource platform',
        roles: [
            'graphic-design',
        ],
        period: 'November 2025',
        duration: '5 days',
        description: 'Table Top Archive Logos is a branding project for a website that provides resources and information about tabletop role-playing games. The project includes multiple logo variations using pink, purple, blue, green, and red color palettes, with light, dark, and animated versions created for different digital environments.',
        responsibilities: [
            'Developed multiple logo concepts representing creativity, adventure, collaboration, and tabletop gaming',
            'Created five color variations to give the brand a flexible and recognizable visual identity',
            'Designed light and dark versions to keep each logo readable across different backgrounds',
            'Produced animated logo treatments for use in videos, social content, and digital introductions',
        ],
        impact: [
            'Created a flexible logo system capable of supporting multiple website themes and visual contexts',
            'Established a vibrant brand identity designed to appeal to a diverse tabletop gaming community',
            'Maintained consistent typography, composition, and brand recognition across five color variations',
            'Completed the concept, variations, animation, and final presentation within five days',
        ],
        technologies: [
            'Canva',
            'Logo Design',
            'Brand Identity',
            'Motion Graphics',
        ],
        color: "#f472b6",
        accentColor: "#c026d3",
        thumbnail: '/projects/tta-logos/TTA-Pink.png',
        screenshots: [
            '/projects/tta-logos/TTA-Pink.png',
            '/projects/tta-logos/Pink-Dark-TTA.png',
            '/projects/tta-logos/Pink-Light-TTA.png',
            '/projects/tta-logos/TTA-Blue.png',
            '/projects/tta-logos/Blue-Dark-TTA.png',
            '/projects/tta-logos/Blue-Light-TTA.png',
            '/projects/tta-logos/TTA-Green.png',
            '/projects/tta-logos/Green-Dark-TTA.png',
            '/projects/tta-logos/Green-Light-TTA.png',
            '/projects/tta-logos/TTA-Purple.png',
            '/projects/tta-logos/Purple-Dark-TTA.png',
            '/projects/tta-logos/Purple-Light-TTA.png',
            '/projects/tta-logos/TTA-Red.png',
            '/projects/tta-logos/Red-Dark-TTA.png',
            '/projects/tta-logos/Red-Light-TTA.png',
        ],
        links: [
            {
                label: 'View Canva Project',
                url: 'https://canva.link/mlhcmxfm2sisqv1',
                type: 'canva',
            },
        ],
        milestones: [
            {
                label: 'Brand Exploration',
                time: 'Day 1',
                description:
                    'Researched tabletop gaming visuals and defined the brand’s adventurous, welcoming, and creative direction.',
            },
            {
                label: 'Logo Concept',
                time: 'Day 2',
                description:
                    'Designed the primary Table Top Archive logo and refined its typography, layout, and gaming-inspired elements.',
            },
            {
                label: 'Color Variations',
                time: 'Day 3',
                description:
                    'Created pink, purple, blue, green, and red versions while maintaining a consistent logo structure.',
            },
            {
                label: 'Light and Dark Versions',
                time: 'Day 4',
                description:
                    'Adapted each color variation for light and dark backgrounds to improve flexibility and readability.',
            },
            {
                label: 'Animation and Delivery',
                time: 'Day 5',
                description:
                    'Produced animated logo versions, reviewed the complete identity system, and prepared the final assets for presentation.',
            },
        ],
    },
    {
        slug: 'book-library-mockups',
        title: 'Book Library Mockups',
        subtitle: 'A modern reading, reviewing, and book-discovery experience',
        roles: [
            'ui-ux',
        ],
        period: 'December 2024',
        duration: '2 Days',
        description: 'Book Library Mockups is a UI/UX design concept for a digital reading platform where users can organize their libraries, review books, and discover upcoming releases. The project focuses on clean layouts, intuitive navigation, readable content, and visually engaging book presentation for an enjoyable discovery experience.',
        responsibilities: [
            'Planned the application structure and primary navigation for library, review, and upcoming-release experiences',
            'Designed a digital library interface for browsing and organizing book collections',
            'Created book review layouts that prioritize ratings, written feedback, and important title information',
            'Built an interactive Figma prototype connecting the primary screens and user interactions',
        ],
        impact: [
            'Combined personal book organization, community reviews, and upcoming releases into one cohesive experience',
            'Created a clear visual hierarchy that makes book information easy to scan and understand',
            'Established reusable layout patterns for book covers, metadata, reviews, and release information',
            'Completed the interface design and interactive prototype within a two-day design sprint',
        ],
        technologies: [
            'Figma',
            'UI Mockups',
            'Interactive Prototyping',
            'User Flow Design',
        ],
        color: "#f59e0b",
        accentColor: "#f472b6",
        thumbnail: '/projects/book-library-mockups/Library-BL.png',
        screenshots: [
            '/projects/book-library-mockups/Library-BL.png',
            '/projects/book-library-mockups/Library-BL.png',
            '/projects/book-library-mockups/Upcoming-Books-BL.png',
        ],
        links: [
            {
                label: 'View Interactive Figma Prototype',
                url: 'https://www.figma.com/proto/Fvf6GN0D26lR82HqDfFU8N/MockUps?node-id=0-1&t=2rXNnTtUDVLRC9qd-1',
                type: 'figma',
            },
        ],
        milestones: [
            {
                label: 'Planning and Visual Direction',
                time: 'Day 1',
                description:
                    'Defined the application structure, user flow, visual hierarchy, color direction, and layouts for the library and book-review experiences.',
            },
            {
                label: 'Library and Review Mockups',
                time: 'Day 1',
                description:
                    'Designed the personal library and book review screens with accessible navigation, book imagery, ratings, and readable content sections.',
            },
            {
                label: 'Upcoming Releases',
                time: 'Day 2',
                description:
                    'Created the upcoming-books experience to help readers browse anticipated titles and quickly understand their release information.',
            },
            {
                label: 'Prototype and Final Polish',
                time: 'Day 2',
                description:
                    'Connected the screens into an interactive Figma prototype and refined spacing, typography, consistency, and overall presentation.',
            },
        ],
    },
    {
        slug: 'dnd-character-generator',
        title: 'D&D Character Generator',
        subtitle: 'A randomized fantasy character creator built as a Windows desktop application',
        roles: [
            'frontend',
        ],
        period: 'August 2023',
        duration: '4 days',
        description: 'The D&D Character Generator is a Windows desktop application that quickly creates randomized fantasy characters. Users enter a custom character name and generate a combination of gender, age, class, race, and primary ability. The project demonstrates object-oriented C# development, WPF data binding, reusable controls, and XAML interface design.',
        responsibilities: [
            'Designed and developed the Windows desktop interface using WPF and XAML',
            'Created an object-oriented character model containing randomized fantasy attributes',
            'Implemented data binding and property-change notifications to update the interface automatically',
            'Built reusable controls for name input, character limits, and supporting interface content',
        ],
        impact: [
            'Created randomized characters from eight genders, ten ages, fourteen classes, fourteen races, and six abilities',
            'Implemented thousands of possible character combinations through reusable generation logic',
            'Demonstrated reactive interface updates using WPF data binding and INotifyPropertyChanged',
            'Completed the application design, development, testing, and documentation within four days',
        ],
        technologies: [
            'C#',
            '.NET 6',
            'WPF',
            'XAML',
        ],
        color: "#818cf8",
        accentColor: "#c026d3",
        thumbnail: '/projects/dnd-character-generator/Landing.png',
        screenshots: [
            '/projects/dnd-character-generator/Landing.png',
            '/projects/dnd-character-generator/Char1.png',
            '/projects/dnd-character-generator/Char2.png',
        ],
        links: [
            {
                label: 'View GitHub Repository',
                url: 'https://github.com/ahezekiah/DND-Character-Generator',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: 'Project Setup and Interface',
                time: 'Day 1',
                description:
                    'Created the .NET WPF project and designed the main character-generator interface with XAML.',
            },
            {
                label: 'Character Model',
                time: 'Day 2',
                description:
                    'Built the object-oriented character model and added collections for gender, age, class, race, and ability values.',
            },
            {
                label: 'Randomization and Data Binding',
                time: 'Day 3',
                description:
                    'Implemented random character generation, INotifyPropertyChanged, WPF bindings, and automatic interface updates.',
            },
            {
                label: 'Reusable Controls and Testing',
                time: 'Day 4',
                description:
                    'Completed the text-length control, supporting components, custom styling, testing, and project documentation.',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
    {
        slug: '',
        title: '',
        subtitle: '',
        roles: [
            'frontend',
        ],
        period: '',
        duration: '',
        description: '',
        responsibilities: [
            '',
            '',
            '',
            '',
        ],
        impact: [
            '',
            '',
            '',
            '',
        ],
        technologies: [
            '',
            '',
            '',
            '',
        ],
        color: '',
        accentColor: '',
        thumbnail: '',
        screenshots: [
            '',
            '',
            '',
            '',
        ],
        links: [
            {
                label: '',
                url: '',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: '',
                time: '',
                description: '',
            },
        ],
    },
];