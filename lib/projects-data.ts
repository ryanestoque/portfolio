export interface Project {
  id: string;
  slug: string;

  title: string;
  subtitle?: string;

  description: string;
  longDescription?: string;

  year: string;
  status?: "Completed" | "In Progress";

  image: string;
  darkImage?: string;
  gallery?: string[];

  tags: string[];

  role?: string;
  team?: string;
  duration?: string;
  category?: string;

  problem?: string;
  solution?: string;
  features?: string[];

  github?: string;
  demo?: string;
  demoAvailable?: boolean;

  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "01",
    slug: "writewise",

    title: "WriteWise",
    subtitle: "CV & CNN Cursive Handwriting Assessment System",

    description:
      "A computer vision and CNN-based diagnostic system that evaluates cursive handwriting worksheets and tracks student progress across teacher and parent portals.",

    longDescription:
      "WriteWise automates the evaluation of cursive handwriting worksheets by extracting physical stroke features with OpenCV and assessing character formation quality with a fine-tuned MobileNetV2 CNN. Designed for basic education teachers and parents, the system replaces subjective manual grading with transparent, criterion-level diagnostic feedback — complete with interactive vector stroke overlays, dynamic writing tips, and longitudinal progress tracking.",

    year: "2026",
    status: "Completed",

    image: "/images/projects/writewise-light.webp",
    gallery: [],

    tags: [
      "Next.js",
      "FastAPI",
      "Python",
      "OpenCV",
      "TensorFlow",
      "Supabase",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Vercel",
      "Railway",
    ],

    role: "Lead Developer",
    team: "4 Members",
    duration: "2026",
    category: "AI / Full Stack",

    problem:
      "Manual cursive handwriting evaluation is time-consuming, subjective, and inconsistent — leaving basic education teachers with heavy grading workloads and parents with little visibility into their child's handwriting development.",

    solution:
      "A paper-first web platform combining OpenCV stroke feature extraction and a fine-tuned MobileNetV2 CNN to score worksheets across five measurable criteria — Letter Formation, Size Consistency, Spacing, Slant Uniformity, and Baseline Alignment — with explainable visual overlays and progress dashboards.",

    features: [
      "Automated cursive evaluation across 5 measurable criteria using OpenCV and a fine-tuned MobileNetV2 CNN",
      "Interactive vector stroke overlays, qualitative band breakdowns, and dynamic writing tips",
      "Dedicated Teacher & Parent portals with classroom rosters, assignments, Return & Release workflows, and CSV gradebook",
      "Interactive stroke-by-stroke SVG Cursive Guide and custom 3-rule Word Preview sheet",
      "13-code smartphone image quality gate with EXIF stripping and RA 10173 privacy-by-design RLS",
    ],

    github: "https://github.com/ryanestoque/writewise",
    demo: "https://writewise.tech",

    featured: true,
    demoAvailable: true,
  },
  {
    id: "02",
    slug: "wordol",

    title: "Wordol",
    subtitle: "A Cebuano Wordle Game",

    description:
      "A Cebuano word puzzle game inspired by the popular game Wordle",

    longDescription:
      "Wordol is an engaging web-based word puzzle game specifically tailored for the Cebuano language. Inspired by the global phenomenon Wordle, it provides daily challenges to native speakers and language learners alike. The game aims to promote and preserve the Cebuano vocabulary through interactive gameplay, featuring streak tracking and progress saving via Firebase.",

    year: "2025",
    status: "Completed",

    image: "/images/projects/wordol-light.webp",
    darkImage: "/images/projects/wordol-dark.webp",
    gallery: [],

    tags: [
      "Firebase",
      "Vite",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
    ],

    role: "Full Stack Developer",
    team: "4 Members",
    duration: "2025",
    category: "Full Stack",

    problem:
      "There is a lack of modern, interactive digital tools designed to promote and preserve local Philippine languages like Cebuano, making it difficult for younger generations to engage with their native language online.",

    solution:
      "A culturally localized word puzzle game that offers an entertaining daily challenge, encouraging vocabulary retention and language appreciation among Cebuano speakers while providing a smooth, modern web experience.",

    features: [
      "Daily Cebuano five-word puzzles with six attempts",
      "Real-time letter position feedback and validation",
      "Player statistics and win streak tracking with Firebase",
      "Responsive design with seamless dark mode support",
    ],

    github: "https://github.com/ryanestoque/wordol-web",
    demo: "https://wordol-ph.vercel.app",

    featured: false,
    demoAvailable: true,
  },
  {
    id: "03",
    slug: "cross-server",

    title: "Cross-Server",
    subtitle: "HCDC Canteen Web App",

    description:
      "A 2024 unofficial online Holy Cross of Davao College (HCDC) Canteen mockup utilizing local storage",

    longDescription:
      "Cross-Server is an unofficial canteen web app mockup for Holy Cross of Davao College (HCDC), built with vanilla web technologies. The app simulates an online ordering experience — allowing users to browse a menu, manage a cart, and proceed through a checkout flow — all persisted through local storage without a backend.",

    year: "2025",
    status: "Completed",

    image: "/images/projects/cross-server.webp",
    gallery: [],

    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "Vite"
    ],

    role: "Full Stack Developer",
    team: "Solo",
    duration: "2025",
    category: "Frontend",

    problem:
      "The school canteen lacked a digital interface, requiring students to queue in person with no way to browse the menu or plan orders ahead of time.",

    solution:
      "A lightweight web app built with vanilla HTML, CSS, and JavaScript that simulates canteen ordering using local storage for cart and order persistence — no backend required.",

    features: [
      "Menu browsing by food category",
      "Cart management with local storage persistence",
      "Order summary and checkout flow",
      "Responsive design optimized for mobile use",
    ],

    github: "https://github.com/ryanestoque/cross-server",
    demo: "https://cross-server.vercel.app",
    featured: false,
  },
  {
    id: "04",
    slug: "arado-pos",

    title: "Arado Enterprises POS and Inventory System",
    subtitle: "Retail Operations Management System",

    description:
      "A full-stack Point of Sale (POS) and inventory management system utilizing relational database.",

    longDescription:
      "The Arado Enterprises POS system is a comprehensive retail operations platform that handles everything from point-of-sale transactions to inventory tracking and sales analytics. Built with a React frontend and Express.js backend, the system provides real-time inventory updates, role-based access control, and detailed reporting tools for business insights.",

    year: "2025",
    status: "Completed",

    image: "/images/projects/arado-pos-light.webp",
    gallery: [],

    tags: [
      "Node.js",
      "Express.js",
      "React",
      "MySQL",
      "JWT",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "SWR",
      "Render",
      "Vercel",
    ],

    role: "Full Stack Developer",
    team: "4 Members",
    duration: "2025",
    category: "Full Stack",

    problem:
      "The retail business relied on manual tracking for sales and inventory, resulting in data inaccuracies, stock discrepancies, and difficulty generating business insights.",

    solution:
      "A full-stack POS and inventory system with real-time data synchronization, automated stock tracking, and comprehensive reporting dashboards for informed decision-making.",

    features: [
      "Point of Sale interface with barcode scanning support",
      "Real-time inventory tracking with low-stock alerts",
      "Role-based access control with JWT authentication",
      "Sales analytics and reporting dashboards",
      "Product management with category organization",
      "Transaction history with receipt generation",
    ],

    github: "https://github.com/ryanestoque/arado-enterprises-pos",
    demo: "https://arado-enterprises.vercel.app/",

    featured: false,
    demoAvailable: false,
  },
  {
    id: "05",
    slug: "efz-2",

    title: "EFZ 2.0",
    subtitle: "Neobrutalist E-Commerce Platform",

    description:
      "An unofficial e-commerce platform for EFZ Computer Shop, featuring a neobrutalist design.",

    longDescription:
      "EFZ 2.0 reimagines the online shopping experience for a local computer shop with a bold neobrutalist design language. The platform features product browsing with advanced filtering, a shopping cart system, and a checkout flow — all wrapped in a distinctive visual identity that stands apart from conventional e-commerce templates.",

    year: "2026",
    status: "Completed",

    image: "/images/projects/efz-neo-light.webp",
    darkImage: "/images/projects/efz-neo-dark.webp",
    gallery: [],

    tags: [
      "Vite",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Vercel",
    ],

    role: "Frontend Developer",
    team: "4 Members",
    duration: "2026",
    category: "Frontend",

    problem:
      "The local computer shop lacked an online presence that reflected its brand personality. Generic e-commerce templates failed to capture the shop's unique identity and customer experience.",

    solution:
      "A custom-built e-commerce frontend with a neobrutalist design system that creates a memorable shopping experience while maintaining usability and performance.",

    features: [
      "Neobrutalist design system with bold typography and colors",
      "Product catalog with search and category filtering",
      "Shopping cart with persistent state management",
      "Responsive design optimized for all screen sizes",
      "Smooth page transitions and micro-interactions",
    ],

    github: "https://github.com/ryanestoque/efz-2.0",
    demo: "https://efz-neo.vercel.app",

    featured: true,
  },
  {
    id: "06",
    slug: "dripdrop",

    title: "DripDrop",
    subtitle: "Smart Clothesline IoT Dashboard",

    description:
      "A real-time IoT dashboard designed to monitor and remotely control an automated smart clothesline system.",

    longDescription:
      "DripDrop bridges the gap between hardware automation and user-friendly web interfaces. The dashboard provides real-time sensor data visualization, remote control capabilities, and intelligent automation rules for an IoT-powered clothesline system. Users can monitor weather conditions, humidity levels, and system status from anywhere.",

    year: "2026",
    status: "Completed",

    image: "/images/projects/dripdrop-light.webp",
    darkImage: "/images/projects/dripdrop-dark.webp",
    gallery: [],

    tags: [
      "Firebase",
      "Vite",
      "Framer Motion",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Vercel",
    ],

    role: "Full Stack Developer",
    team: "8 Members",
    duration: "2025",
    category: "IoT / Full Stack",

    problem:
      "Manual clothesline management is inefficient and weather-dependent. Users need a way to automate and remotely control their clothesline system based on real-time environmental data.",

    solution:
      "An IoT dashboard that integrates with hardware sensors and actuators, providing real-time monitoring, remote control, and automated responses to changing weather conditions.",

    features: [
      "Real-time sensor data visualization with live charts",
      "Remote motor and servo control via web interface",
      "Weather-based automation rules engine",
      "Push notifications for weather alerts",
      "Historical data logging and trend analysis",
    ],

    github: "https://github.com/ryanestoque",
    demo: "https://drip-drop-alpha.vercel.app/",

    featured: true,
  },
  {
    id: "07",
    slug: "flag-and-play",

    title: "Flag&Play",
    subtitle: "AR Geography Learning App",

    description:
      "An educational augmented reality web application that lets users scan country flags to discover geography facts and 3D landmarks.",

    longDescription:
      "Flag&Play transforms geography education through augmented reality. By pointing a device camera at country flags, users unlock interactive 3D landmarks, cultural facts, and geographical information. The application leverages WebAR technology to create an engaging learning experience without requiring any app installation.",

    year: "2026",
    status: "Completed",

    image: "/images/projects/flag-and-play-light.webp",
    gallery: [],

    tags: [
      "MindAR",
      "Vite",
      "Framer Motion",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Vercel",
    ],

    role: "Frontend Developer",
    team: "4 Members",
    duration: "2026",
    category: "AR / Interactive",

    problem:
      "Traditional geography education relies on static textbooks and memorization, leading to low student engagement and poor retention of geographical knowledge.",

    solution:
      "An AR-powered web application that makes geography interactive and memorable by overlaying 3D landmarks and facts onto physical country flags, turning passive learning into active exploration.",

    features: [
      "WebAR flag detection using MindAR image tracking",
      "Interactive 3D landmark models rendered with Three.js",
      "Country fact cards with cultural and geographical data",
      "No app installation required — runs entirely in the browser",
      "Mobile-optimized camera interface with smooth AR overlays",
    ],

    github: "https://github.com/ryanestoque/flag-and-play",
    demo: "https://flag-and-play.vercel.app",

    featured: true,
  },
];

/** Find a project by its URL slug */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Get all projects marked as featured */
export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}