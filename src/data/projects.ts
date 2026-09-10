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
            'Framer',
            'Framer Motion',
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
                label: 'View Interactive Framer Prototype',
                url: 'https://celestial-charm.framer.website',
                type: 'framer',
            },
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
            label: 'Planning and Project Foundation',
            time: 'Early March 2025',
            description:
                'Defined the platform concept, planned its core features, established the React and Express applications, and created the initial storefront structure.',
        },
        {
            label: 'Authentication and Account System',
            time: 'Late March - Early April 2025',
            description:
                'Implemented registration, login, protected routes, password hashing, account recovery, forgot-password functionality, and password visibility controls.',
        },
        {
            label: 'Quizzes and User Dashboard',
            time: 'Late April 2025',
            description:
                'Created knowledge and personality quizzes, added scoring and saved results, and developed the personalized user dashboard.',
        },
        {
            label: 'Profiles and Virtual Currency',
            time: 'Early May 2025',
            description:
                'Expanded user profiles with quiz information, gem balances, personalized content, and virtual-currency functionality.',
        },
        {
            label: 'Product Collections and Storefront',
            time: 'Mid-May 2025',
            description:
                'Built storefront collections for K-pop, anime, fashion, fragrances, jewelry, and other fandom-inspired products.',
        },
        {
            label: 'Gem Store and Purchasing',
            time: 'Late May - Early June 2025',
            description:
                'Added quiz difficulty levels, gem rewards, purchasable gem bundles, product checkout, and gem-based transactions.',
        },
        {
            label: 'Cart, Wishlist, and Inventory',
            time: 'Late June 2025',
            description:
                'Implemented cart management, wishlists, checkout workflows, and a personalized inventory for purchased products.',
        },
        {
            label: 'Books, Reviews, and Communication',
            time: 'July 2025',
            description:
                'Integrated Google Books recommendations, developed the public reviews experience, and worked on contact and user-submitted content features.',
        },
        {
            label: 'Responsive Design and Content Expansion',
            time: 'August 2025',
            description:
                'Improved mobile and desktop responsiveness, expanded product collections, refined navigation, and polished the visual presentation.',
        },
        {
            label: 'Testing, Deployment, and Presentation',
            time: 'September 2025',
            description:
                'Tested the complete application, resolved final issues, deployed the frontend through Vercel and backend through Render, and prepared the capstone presentation.',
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
                time: 'Early April 2026',
                description:
                    'Translated the Figma wireframes into reusable React components, configured routing, and established the responsive neon-inspired visual system.',
            },
            {
                label: 'Movie and Actor Discovery',
                time: 'Late April - Early May 2026',
                description:
                    'Integrated TMDB to support trending content, genre collections, movie and actor searches, movie details, biographies, and filmographies.',
            },
            {
                label: 'Community Review System',
                time: 'Mid-May 2026',
                description:
                    'Built the Express and MongoDB review system with star ratings, review creation, community browsing, likes, comments, updates, and deletion endpoints.',
            },
            {
                label: 'Infrastructure and Testing',
                time: 'Late May - Early June 2026',
                description:
                    'Configured Docker Compose, MongoDB and PostgreSQL services, database seeders, Adminer, environment variables, and Jest API tests.',
            },
            {
                label: 'Production Deployment',
                time: 'Late June 2026',
                description:
                    'Completed responsive testing, resolved production integration issues, created the optimized build, and deployed the frontend through AWS Amplify.',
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
        duration: '5 Days',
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
        duration: '4 Days',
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
        slug: 'unit-converter',
        title: 'Unit Converter',
        subtitle: 'A native Android app for converting currencies, temperatures, lengths, and weights',
        roles: [
            'mobile-frontend',
        ],
        period: 'December 2022',
        duration: '3 Days',
        description: 'Unit Converter is a native Android application that converts values across four categories: currency, temperature, length, and weight. Users can enter a value in any supported unit and instantly view its equivalent in the other units. The app uses dedicated Java classes for its conversion calculations and Android XML layouts for each converter screen.',
        responsibilities: [
            'Designed and developed the mobile interface using Android XML layouts and ConstraintLayout',
            'Implemented conversion calculations for currency, temperature, length, and weight units',
            'Created navigation between the main menu and four dedicated converter screens',
            'Added numeric input validation, clear controls, and error messages to prevent invalid conversions',
        ],
        impact: [
            'Delivered four conversion tools within a single native Android application',
            'Supported seven currencies, three temperature units, six length units, and four weight units',
            'Separated calculation logic into reusable Java classes for easier maintenance',
            'Completed the application design, development, and testing within three days',
        ],
        technologies: [
            'Java',
            'Android SDK',
            'XML',
            'Gradle',
        ],
        color: "#34d399",
        accentColor: "#818cf8",
        thumbnail: '/projects/unit-converter/Landing.png',
        screenshots: [
            '/projects/unit-converter/LandingPage.png',
            '/projects/unit-converter/Temp-Con.png',
            '/projects/unit-converter/Currency-Con.png',
            '/projects/unit-converter/Length-Con.png',
            '/projects/unit-converter/Weight-Con.png',
        ],
        links: [
            {
                label: 'View GitHub Repository',
                url: 'https://github.com/ahezekiah/Unit-Converter',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: 'Interface and Navigation',
                time: 'Day 1',
                description: 'Created the Android project, main menu, converter layouts, and navigation between each screen.',
            },
            {
                label: 'Conversion Features',
                time: 'Day 2',
                description: 'Implemented the Java calculation classes for currency, temperature, length, and weight conversions.',
            },
            {
                label: 'Validation and Testing',
                time: 'Day 3',
                description: 'Added input validation, clear controls, error feedback, and tested the conversion workflows.',
            },
        ],
    },
    {
        slug: 'github-user-finder',
        title: 'GitHub User Finder',
        subtitle: 'A React application for finding and viewing public GitHub profiles',
        roles: [
            'frontend',
        ],
        period: 'January 2026',
        duration: '1 Day',
        description: 'GitHub User Finder is a React application that allows users to search for public GitHub accounts by username. It connects to the GitHub REST API and displays the matching user’s avatar, name, biography, and a direct link to their GitHub profile. The application also provides loading feedback, input validation, and clear error handling when a user cannot be found.',
        responsibilities: [
            'Built reusable React components for the search form and profile results',
            'Integrated the GitHub REST API using asynchronous Fetch requests',
            'Managed search queries, API responses, loading states, and errors with React hooks',
            'Added input validation and conditional rendering for a clear search experience',
        ],
        impact: [
            'Enabled users to retrieve public GitHub profile information through a username search',
            'Displayed profile avatars, names, biographies, and external GitHub profile links',
            'Prevented empty searches and provided helpful feedback for unsuccessful requests',
            'Completed the application’s design, development, API integration, and testing in one day',
        ],
        technologies: [
            'React 19',
            'JavaScript',
            'GitHub REST API',
            'Vite',
        ],
        color: "#818cf8",
        accentColor: "#c026d3",
        thumbnail: '/projects/github-user-finder/Landing.png',
        screenshots: [
            '/projects/github-user-finder/Landing.png',
            '/projects/github-user-finder/User-1.png',
            '/projects/github-user-finder/User-2.png',
        ],
        links: [
            {
                label: 'View GitHub Repository',
                url: 'https://github.com/ahezekiah/github-user-finder',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: 'Project Setup and Interface',
                time: 'Day 1 — Morning',
                description: 'Created the React and Vite project, designed the search interface, and separated the interface into reusable components.',
            },
            {
                label: 'GitHub API Integration',
                time: 'Day 1 — Afternoon',
                description: 'Connected the application to the GitHub REST API and displayed profile information returned from username searches.',
            },
            {
                label: 'Validation and Testing',
                time: 'Day 1 — Evening',
                description: 'Added loading feedback, empty-input prevention, missing-user error handling, and completed final application testing.',
            },
        ],
    },
    {
        slug: 'digital-art-gallery',
        title: 'Digital Art Gallery',
        subtitle: 'An interactive gallery for browsing, filtering, and submitting artwork',
        roles: [
            'frontend',
        ],
        period: 'January 2026',
        duration: '3 Days',
        description: 'Digital Art Gallery is a React application where visitors can browse artwork, filter pieces by category, and view detailed information about individual works. It demonstrates nested and dynamic routing, protected pages, mock authentication, responsive layouts, and browser-based data persistence. Authenticated users can submit new artwork that remains available through localStorage.',
        responsibilities: [
            'Built reusable React components and responsive pages for browsing artwork',
            'Created nested, dynamic, protected, and fallback routes with React Router',
            'Implemented mock login and logout functionality with protected-route redirects',
            'Developed an artwork submission form and persisted submitted pieces with localStorage',
        ],
        impact: [
            'Organized artwork into Photography, Painting, Sculpture, and Digital categories',
            'Enabled visitors to filter artwork and open dedicated detail pages using dynamic URLs',
            'Created a protected submission workflow without requiring a backend or database',
            'Delivered a multi-page responsive application with authentication and persistent data in three days',
        ],
        technologies: [
            'React 19',
            'JavaScript',
            'React Router 7',
            'Vite',
        ],
        color: "#818cf8",
        accentColor: "#c026d3",
        thumbnail: '/projects/digital-art-gallery/Landing.png',
        screenshots: [
            '/projects/digital-art-gallery/Landing.png',
            '/projects/digital-art-gallery/About.png',
            '/projects/digital-art-gallery/Gallery.png',
            '/projects/digital-art-gallery/Photography.png',
            '/projects/digital-art-gallery/Painting.png',
            '/projects/digital-art-gallery/Details.png',
            '/projects/digital-art-gallery/Sculpture.png',
            '/projects/digital-art-gallery/Digital.png',
            '/projects/digital-art-gallery/Login.png',
            '/projects/digital-art-gallery/Submit.png',
        ],
        links: [
            {
                label: 'View GitHub Repository',
                url: 'https://github.com/ahezekiah/digital-art-gallery',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: 'Gallery Foundation',
                time: 'Day 1',
                description: 'Created the React project, reusable navigation components, homepage, gallery layout, and responsive artwork grid.',
            },
            {
                label: 'Routing and Artwork Discovery',
                time: 'Day 2',
                description: 'Implemented nested category routes, dynamic artwork detail pages, redirects, active navigation, and a custom 404 page.',
            },
            {
                label: 'Authentication and Submissions',
                time: 'Day 3',
                description: 'Added mock authentication, protected routing, artwork submissions, localStorage persistence, styling, and final testing.',
            },
        ],
    },
    {
        slug: 'task-flow-pro',
        title: 'Task Flow Pro',
        subtitle: 'A collaborative task-management platform for individuals and teams',
        roles: [
            'full-stack',
        ],
        period: 'January 2026 - March 2026',
        duration: '3 Months',
        description: 'Task Flow Pro is a collaborative full-stack task-management platform developed as a three-month team capstone. It allows users to organize personal and team tasks, assign responsibilities, set priorities and deadlines, upload attachments, leave comments, and monitor progress. The platform also includes role-based permissions, a drag-and-drop Kanban board, calendar scheduling, an activity feed, and an administrative dashboard.',
        responsibilities: [
            'Contributed to the initial planning and established the application’s frontend foundation',
            'Created the core React Router structure and navigation between application pages',
            'Developed baseline responsive styling and reusable interface patterns with Tailwind CSS',
            'Implemented the task-attachment workflow, including file selection, uploading, and attachment display',
        ],
        impact: [
            'Helped deliver a centralized platform for managing both personal and collaborative team tasks',
            'Enabled task organization through list, Kanban, calendar, and activity-feed views',
            'Added file attachments so users could include supporting resources with their tasks',
            'Contributed to a responsive multi-user application with protected routes and role-based access',
        ],
        technologies: [
            'React 19',
            'Vite',
            'JavaScript',
            'Tailwind CSS',
            'Framer Motion',
            'React Router',
            'Node.js',
            'Express',
            'JWT',
            'bcrypt',
            'Multer',
            'PostgreSQL',
            'Prisma ORM',
            'Supabase',
            'Docker',
            'Render',
            'Vercel',
        ],
            color: "#c026d3",
            accentColor: "#818cf8",
            thumbnail: '/projects/task-flow/Landing.png',
            screenshots: [
                '/projects/task-flow/Landing.png',
                '/projects/task-flow/AddTask.png',
                '/projects/task-flow/Dashboard.png',
                '/projects/task-flow/Team.png',
                '/projects/task-flow/TeamDetails.png',
                '/projects/task-flow/Kanban.png',
                '/projects/task-flow/Activity.png',
                '/projects/task-flow/Calendar.png',
                '/projects/task-flow/AdminDash.png',
            ],
        links: [
            {
                label: 'View GitHub Repository',
                url: 'https://github.com/ahezekiah/task-flow',
                type: 'github',
            },
            {
                label: 'View Live Website',
                url: 'https://task-flow-nine-liard.vercel.app',
                type: 'live',
            },
        ],
        milestones: [
            {
                label: 'Planning and Frontend Foundation',
                time: 'January 2026',
                description: 'Defined the project requirements, organized team responsibilities, initialized the React application, and created the core layouts, routes, navigation, and baseline styling.',
            },
            {
                label: 'Authentication and Database Integration',
                time: 'Late January - Early February 2026',
                description: 'Connected the PostgreSQL database through Prisma and implemented registration, login, password hashing, JWT authentication, and protected routes.',
            },
            {
                label: 'Task Management',
                time: 'February 2026',
                description: 'Implemented task creation, editing, deletion, completion tracking, priorities, due dates, filters, and detailed task pages.',
            },
            {
                label: 'Teams and Collaboration',
                time: 'Late February - Early March 2026',
                description: 'Added team creation, member invitations, task assignments, comments, member management, and role-based permissions.',
            },
            {
                label: 'Attachments and Productivity Views',
                time: 'Mid-March 2026',
                description: 'Implemented task file attachments and added the drag-and-drop Kanban board, calendar scheduling, and activity feed.',
            },
            {
                label: 'Responsive Design and Deployment',
                time: 'Late March 2026',
                description: 'Improved mobile responsiveness, added compact navigation, fixed integration issues, tested the main workflows, and deployed the application.',
            },
        ],
    },
    {
        slug: 'reel-reviews',
        title: 'Reel Reviews',
        subtitle: 'A full-stack movie journal for writing, rating, and discovering reviews',
        roles: [
            'full-stack',
        ],
        period: 'August 2026',
        duration: '5 Days',
        description: 'Reel Reviews is a full-stack movie review application where users can write reviews, assign ratings from one to five stars, browse recently submitted entries, and search reviews by movie title. It uses a Next.js frontend, an Express REST API, and Supabase for persistent review storage.',
        responsibilities: [
            'Designed and developed a responsive movie-journal interface using Next.js and React',
            'Created reusable navigation, review-card, review-list, search, and form components',
            'Built Express REST endpoints for creating, retrieving, and searching movie reviews',
            'Connected the backend to Supabase and implemented validation, error handling, unique IDs, and timestamps',
        ],
        impact: [
            'Enabled visitors to submit movie reviews with a reviewer name, written feedback, and a one-to-five-star rating',
            'Created case-insensitive partial-title searching so reviews can be found without entering an exact title',
            'Displayed recent and complete review collections using reusable responsive components',
            'Deployed a working full-stack application with persistent cloud-based review storage in five days',
        ],
        technologies: [
            'Next.js 16',
            'React 19',
            'JavaScript',
            'CSS',
            'Node.js',
            'Express',
            'Supabase',
            'REST API',
            'AWS Amplify',
            'Render'
        ],
        color: "#c026d3",
        accentColor: "#818cf8",
        thumbnail: '/projects/reel-reviews/Landing.png',
        screenshots: [
            '/projects/reel-reviews/Landing.png',
            '/projects/reel-reviews/Write.png',
            '/projects/reel-reviews/Search.png',
            '/projects/reel-reviews/All.png',
        ],
        links: [
            {
                label: 'View GitHub Repository',
                url: 'https://github.com/ahezekiah/reel-reviews',
                type: 'github',
            },
            {
                label: 'View Live Website',
                url: 'https://main.d2to9nepimkhu2.amplifyapp.com/',
                type: 'live',
            },
        ],
        milestones: [
            {
                label: 'Planning and Project Setup',
                time: 'Day 1',
                description: 'Defined the movie-journal concept, established the Next.js and Express applications, and planned the frontend-to-backend data flow.',
            },
            {
                label: 'Review Interface',
                time: 'Day 2',
                description: 'Created the responsive homepage, navigation, review cards, review collections, and reusable application components.',
            },
            {
                label: 'Review API and Storage',
                time: 'Day 3',
                description: 'Built the Express REST API, connected it to Supabase, and implemented persistent review creation and retrieval.',
            },
            {
                label: 'Search and Validation',
                time: 'Day 4',
                description: 'Added partial-title searching, rating validation, required-field checks, loading states, success feedback, and error handling.',
            },
            {
                label: 'Testing and Deployment',
                time: 'Day 5',
                description: 'Tested the complete review workflow, configured production environment variables, created the optimized build, and deployed the frontend through AWS Amplify.',
            },
        ],
    },
    {
        slug: 'focus-flow',
        title: 'Focus Flow',
        subtitle: 'A customizable productivity platform for focused work sessions',
        roles: [
            'full-stack',
        ],
        period: 'June 2026 - September 2026',
        duration: '3 Months',
        description: 'Focus Flow is a full-stack productivity platform designed to help users plan tasks, complete structured focus sessions, and monitor their progress. Users can configure session lengths, define objectives, attach tasks, select background audio, pause or resume active timers, and review completed sessions. The platform also supports secure user accounts, profile management, custom playlists, and persistent cloud storage through AWS.',
        responsibilities: [
            'Translated the Figma prototype into a responsive React application with reusable components and structured session workflows',
            'Developed configurable focus timers with task selection, objectives, pause and resume controls, and completion tracking',
            'Built audio-file and playlist features that allow users to upload, organize, save, and play background audio',
            'Integrated AWS authentication, APIs, database storage, file storage, profile management, and production deployment',
        ],
        impact: [
            'Allowed users to create focused work sessions using preset or custom durations',
            'Combined task planning, session objectives, timers, and background audio within one productivity workflow',
            'Persisted user profiles, tasks, sessions, audio files, and playlists across devices and page refreshes',
            'Delivered a responsive cloud-hosted application with secure accounts and scalable AWS services',
        ],
        technologies: [
            'React 19',
            'TypeScript',
            'Vite',
            'CSS',
            'AWS Amplify',
            'Render',
            'Amazon Cognito',
            'Amazon DynamoDB',
            'Amazon S3',
            'AWS Lambda',
            'Amazon API Gateway',
            'Node.js',
            'Figma',
        ],
        color: "#c026d3",
        accentColor: "#818cf8",
        thumbnail: '/projects/focus-flow/Landing.png',
        screenshots: [
            '/projects/focus-flow/Landing.png',
            '/projects/focus-flow/Setup.png',
            '/projects/focus-flow/Onboarding.png',
            '/projects/focus-flow/Dashboard.png',
            '/projects/focus-flow/Session.png',
            '/projects/focus-flow/InSession.png',
            '/projects/focus-flow/Music.png',
            '/projects/focus-flow/Audio.png',
            '/projects/focus-flow/Playlists.png',
            '/projects/focus-flow/Sounds.png',
            '/projects/focus-flow/Analytics.png',
            '/projects/focus-flow/Themes.png',
        ],
        links: [
            {
                label: 'View Interactive Figma Prototype',
                url: 'https://www.figma.com/make/RBtevWx806UNNXZTg3kGux/FocusFlow-Productivity-Dashboard?t=v6rwv6reR8ulqGYV-1',
                type: 'figma',
            },
            {
                label: 'View GitHub Repository',
                url: 'https://github.com/ahezekiah/focus-flow',
                type: 'github',
            },
            {
                label: 'View Live Website',
                url: 'https://production.d1fzyvsvdj80zk.amplifyapp.com',
                type: 'live',
            },
        ],
        milestones: [
            {
                label: 'Research and Product Design',
                time: 'Late June 2026',
                description: 'Defined the productivity workflow, created the interactive Figma prototype, planned the application architecture, and established the visual design system.',
            },
            {
                label: 'Frontend and Authentication Foundation',
                time: 'Late June - Early July 2026',
                description: 'Built the React application structure, reusable interface components, responsive navigation, account registration, login, and protected routes.',
            },
            {
                label: 'Focus Session Workflow',
                time: 'Mid-July 2026',
                description: 'Implemented session setup, preset and custom durations, objectives, task selection, review steps, and active timer controls.',
            },
            {
                label: 'Tasks and Session Persistence',
                time: 'Late July - Early August 2026',
                description: 'Connected tasks and focus sessions to cloud storage, added session status updates, and preserved progress across application views.',
            },
            {
                label: 'Audio and Playlist System',
                time: 'Mid-August 2026',
                description: 'Developed audio uploads, background playback, playlist creation, saved audio selections, and AWS file-storage integration.',
            },
            {
                label: 'Profiles and Workflow Refinement',
                time: 'Late August 2026',
                description: 'Expanded profile management, improved session completion behavior, corrected task and audio persistence issues, and refined responsive layouts.',
            },
            {
                label: 'Production Testing and Deployment',
                time: 'Early September 2026',
                description: 'Completed production testing, resolved AWS integration issues, configured the deployment environment, and released the application through AWS Amplify.',
            },
        ],
    },
    {
        slug: 'tech-care',
        title: 'Tech.Care Patient Dashboard',
        subtitle: 'A responsive healthcare dashboard powered by live patient data',
        roles: [
            'frontend',
        ],
        period: 'June 2026',
        duration: '6 Days',
        description: 'Tech.Care is a responsive patient dashboard developed from an Adobe XD healthcare interface. The application retrieves patient information from a REST API, filters the response for Jessica Taylor, and organizes her profile, diagnosis history, laboratory results, vital signs, and health metrics into an accessible dashboard. Chart.js is used to visualize changes in her systolic and diastolic blood pressure.',
        responsibilities: [
            'Translated the supplied Adobe XD design into reusable React components',
            'Integrated the Patient Data REST API and filtered its response for Jessica Taylor',
            'Created a Chart.js visualization for systolic and diastolic blood-pressure history',
            'Built responsive layouts for patient details, diagnostic records, vital signs, and laboratory results',
        ],
        impact: [
            'Converted a static healthcare mockup into a functional data-driven dashboard',
            'Presented complex medical information through organized cards, tables, lists, and charts',
            'Maintained visual consistency with the original Adobe XD design across the interface',
            'Delivered the responsive frontend, API integration, data visualization, and testing within six days',
        ],
        technologies: [
            'Adobe XD',
            'React 19',
            'JavaScript',
            'CSS3',
            'Vite',
            'Chart.js',
            'REST API',
            'Fetch API',
        ],
        color: "#818cf8",
        accentColor: "#c026d3",
        thumbnail: '/projects/coding-challenge/Dashboard.png',
        screenshots: [
            '/projects/coding-challenge/Dashboard.png',
            '/projects/coding-challenge/Dashboard-Code.png',
        ],
        links: [
            {
                label: 'View AdobeXD Mockup',
                url: 'https://xd.adobe.com/view/3f9ab587-7536-4db8-a7dd-64d474e10867-6ac9/?hints=off',
                type: 'adobe-xd',
            },
            {
                label: 'View GitHub Repository',
                url: 'https://github.com/ahezekiah/coding-challenge',
                type: 'github',
            },
        ],
        milestones: [
            {
                label: 'Design Analysis and Setup',
                time: 'Day 1',
                description: 'Reviewed the Adobe XD mockup, identified reusable interface sections, initialized the React project, and established the page structure.',
            },
            {
                label: 'Dashboard Layout',
                time: 'Day 2',
                description: 'Built the navigation, patient list, profile panel, diagnostic history, and main dashboard layout.',
            },
            {
                label: 'Patient API Integration',
                time: 'Day 3',
                description: 'Connected the application to the Patient Data API and filtered the returned records to display Jessica Taylor’s information.',
            },
            {
                label: 'Health Data Visualization',
                time: 'Day 4',
                description: 'Integrated Chart.js and plotted systolic and diastolic blood-pressure readings from the patient’s diagnostic history.',
            },
            {
                label: 'Responsive Styling',
                time: 'Day 5',
                description: 'Refined spacing, typography, colors, cards, tables, and responsive behavior to closely match the supplied design.',
            },
            {
                label: 'Testing and Final Refinements',
                time: 'Day 6',
                description: 'Tested API loading, data rendering, chart behavior, and responsive layouts before completing the project.',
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