import {
  ProjectItem,
  ServiceDetail,
  PricingPlan,
  ProcessStepItem,
  FaqItem,
  TestimonialItem,
  TechItem,
  StatItem,
  TimelineMilestone,
  OrderAddOnItem,
} from '../types';

export const DEFAULT_ADDONS: OrderAddOnItem[] = [
  {
    id: 'addon-source-ownership',
    name: 'Source Files & Project Ownership',
    description:
      'Receive the agreed source files, editable project assets, and applicable usage rights after final payment.',
    bestFor: 'Clients who want complete project files for future editing or maintenance.',
    price: 12,
    priceINR: 999,
    category: 'Websites',
    isActive: true,
  },
  {
    id: 'addon-priority-delivery',
    name: 'Priority Delivery',
    description:
      'Move your project into the priority queue with an accelerated delivery schedule, subject to project scope and availability.',
    bestFor: 'Time-sensitive launches and campaigns.',
    price: 12,
    priceINR: 999,
    category: 'All',
    isActive: true,
  },
  {
    id: 'addon-seo-performance',
    name: 'SEO & Performance Setup',
    description:
      "Improve your website's search visibility and technical performance with essential SEO configuration and performance optimization.",
    includes: [
      'SEO meta titles & descriptions',
      'Open Graph configuration',
      'Sitemap setup',
      'Structured data where applicable',
      'Performance optimization',
      'Search Console readiness',
    ],
    price: 18,
    priceINR: 1499,
    category: 'Websites',
    isActive: true,
  },
  {
    id: 'addon-maintenance-6m',
    name: '6-Month Website Maintenance',
    description:
      'Keep your website maintained after launch with ongoing technical assistance and routine updates.',
    includes: [
      'Minor content updates',
      'Bug fixes',
      'Technical maintenance',
      'Security-related updates where applicable',
      'Backup assistance',
      'General website support',
    ],
    price: 59,
    priceINR: 4999,
    category: 'Websites',
    isActive: true,
  },
  {
    id: 'addon-print-master-files',
    name: 'Print-Ready Master Files',
    description:
      'Get professionally prepared files suitable for both digital publishing and professional printing.',
    includes: [
      'High-resolution PDF',
      'PNG',
      'SVG where applicable',
      'Print-ready artwork',
      'Editable source file where included in the selected scope',
    ],
    price: 9.99,
    priceINR: 799,
    category: 'Design',
    isActive: true,
  },
  {
    id: 'addon-motion-premium-audio',
    name: 'Motion Graphics & Premium Audio',
    description:
      'Enhance your video with professional motion graphics, animated typography, transitions, sound effects, and audio refinement.',
    includes: [
      'Animated typography',
      'Motion transitions',
      'Visual effects',
      'Sound effects',
      'Audio enhancement',
      'Final social/video export',
    ],
    price: 24,
    priceINR: 1999,
    category: 'Video',
    isActive: true,
  },
];

export const STATS_DATA: StatItem[] = [
  {
    label: 'Poster Designs',
    value: 50,
    suffix: '+',
    description: 'High-impact marketing graphics crafted for brands, campaigns, and social media.',
  },
  {
    label: 'Excel & BI Dashboards',
    value: 15,
    suffix: '+',
    description: 'Automated analytics dashboards designed for clearer, data-driven decisions.',
  },
  {
    label: 'Websites Built',
    value: 25,
    suffix: '+',
    description: 'Modern, responsive websites developed to strengthen your digital presence.',
  },
  {
    label: 'Commitment to Quality',
    value: 100,
    suffix: '%',
    description: 'Focused on reliable delivery, thoughtful design, and clean implementation.',
  },
  {
    label: 'Daily Availability',
    value: 12,
    suffix: 'h',
    description: 'Client communication and project support available from 10 AM to 10 PM.',
  },
];

export const TIMELINE_DATA: TimelineMilestone[] = [
  {
    id: 'tl-1',
    year: '2026',
    title: 'The Beginning',
    desc: 'Started with a vision to combine creativity, technology, and data under one digital studio.',
    isPublished: true,
  },
  {
    id: 'tl-2',
    year: '2026',
    title: 'Expanding Our Skills',
    desc: 'Built capabilities across websites, dashboards, graphic design, and video editing.',
    isPublished: true,
  },
  {
    id: 'tl-3',
    year: '2026',
    title: 'Building Our Portfolio',
    desc: 'Turned ideas into real digital projects while continuously learning and improving.',
    isPublished: true,
  },
  {
    id: 'tl-4',
    year: '2026',
    title: 'The Journey Continues',
    desc: 'Officially launched SM DIGITAL STUDIO to help growing businesses build a stronger digital presence.',
    isPublished: true,
  },
];

export const TECH_CATEGORIES_LIST = [
  'All',
  'Web Development',
  'Analytics',
  'Design',
  'Video',
  'Deployment',
] as const;

export const TECH_GRID: TechItem[] = [
  // Web Development
  {
    id: 'tech-react',
    name: 'React',
    category: 'Web Development',
    experienceLevel: 'Advanced (Primary Production)',
    subtitle: 'Modern component-based web development',
    icon: 'Atom',
    isPublished: true,
  },
  {
    id: 'tech-js',
    name: 'JavaScript',
    category: 'Web Development',
    experienceLevel: 'Advanced (Primary Production)',
    subtitle: 'Interactive and functional web experiences',
    icon: 'Code2',
    isPublished: true,
  },
  {
    id: 'tech-htmlcss',
    name: 'HTML & CSS',
    category: 'Web Development',
    experienceLevel: 'Advanced (Primary Production)',
    subtitle: 'Responsive website structure and styling',
    icon: 'Layers',
    isPublished: true,
  },
  {
    id: 'tech-tailwind',
    name: 'Tailwind CSS',
    category: 'Web Development',
    experienceLevel: 'Advanced (Primary Production)',
    subtitle: 'Modern responsive interface design',
    icon: 'Palette',
    isPublished: true,
  },
  {
    id: 'tech-vite',
    name: 'Vite',
    category: 'Web Development',
    experienceLevel: 'Intermediate (Proficient)',
    subtitle: 'Fast modern web development workflow',
    icon: 'Zap',
    isPublished: true,
  },
  {
    id: 'tech-motion',
    name: 'Framer Motion',
    category: 'Web Development',
    experienceLevel: 'Intermediate (Proficient)',
    subtitle: 'Smooth animations and interactive experiences',
    icon: 'Sparkles',
    isPublished: true,
  },

  // Analytics
  {
    id: 'tech-excel',
    name: 'Microsoft Excel',
    category: 'Analytics',
    experienceLevel: 'Advanced (Primary Production)',
    subtitle: 'Business reporting and data analysis',
    icon: 'FileSpreadsheet',
    isPublished: true,
  },
  {
    id: 'tech-powerquery',
    name: 'Power Query',
    category: 'Analytics',
    experienceLevel: 'Advanced (Primary Production)',
    subtitle: 'Data cleaning and transformation',
    icon: 'Database',
    isPublished: true,
  },
  {
    id: 'tech-powerbi',
    name: 'Power BI',
    category: 'Analytics',
    experienceLevel: 'Intermediate (Proficient)',
    subtitle: 'Interactive business intelligence dashboards',
    icon: 'BarChart3',
    isPublished: true,
  },
  {
    id: 'tech-vba',
    name: 'VBA',
    category: 'Analytics',
    experienceLevel: 'Intermediate (Proficient)',
    subtitle: 'Excel automation and workflow enhancement',
    icon: 'Terminal',
    isPublished: true,
  },
  {
    id: 'tech-tableau',
    name: 'Tableau',
    category: 'Analytics',
    experienceLevel: 'Intermediate (Proficient)',
    subtitle: 'Interactive data visualization',
    icon: 'PieChart',
    isPublished: true,
  },

  // Design
  {
    id: 'tech-figma',
    name: 'Figma',
    category: 'Design',
    experienceLevel: 'Intermediate (Proficient)',
    subtitle: 'UI design and visual prototyping',
    icon: 'Figma',
    isPublished: true,
  },
  {
    id: 'tech-photoshop',
    name: 'Adobe Photoshop',
    category: 'Design',
    experienceLevel: 'Advanced (Primary Production)',
    subtitle: 'Professional graphic and image editing',
    icon: 'Image',
    isPublished: true,
  },
  {
    id: 'tech-illustrator',
    name: 'Adobe Illustrator',
    category: 'Design',
    experienceLevel: 'Intermediate (Proficient)',
    subtitle: 'Vector graphics and visual design',
    icon: 'PenTool',
    isPublished: true,
  },
  {
    id: 'tech-canva',
    name: 'Canva',
    category: 'Design',
    experienceLevel: 'Advanced (Primary Production)',
    subtitle: 'Fast social media and marketing creatives',
    icon: 'Layout',
    isPublished: true,
  },

  // Video
  {
    id: 'tech-premiere',
    name: 'Adobe Premiere Pro',
    category: 'Video',
    experienceLevel: 'Intermediate (Proficient)',
    subtitle: 'Professional video editing',
    icon: 'Video',
    isPublished: true,
  },
  {
    id: 'tech-aftereffects',
    name: 'Adobe After Effects',
    category: 'Video',
    experienceLevel: 'Intermediate (Proficient)',
    subtitle: 'Motion graphics and visual effects',
    icon: 'Film',
    isPublished: true,
  },
  {
    id: 'tech-davinci',
    name: 'DaVinci Resolve',
    category: 'Video',
    experienceLevel: 'Intermediate (Proficient)',
    subtitle: 'Video editing and color grading',
    icon: 'Clapperboard',
    isPublished: true,
  },
  {
    id: 'tech-capcut',
    name: 'CapCut',
    category: 'Video',
    experienceLevel: 'Advanced (Primary Production)',
    subtitle: 'Short-form social media editing',
    icon: 'Zap',
    isPublished: true,
  },

  // Deployment
  {
    id: 'tech-git',
    name: 'Git',
    category: 'Deployment',
    experienceLevel: 'Intermediate (Proficient)',
    subtitle: 'Version control and project management',
    icon: 'GitBranch',
    isPublished: true,
  },
  {
    id: 'tech-github',
    name: 'GitHub',
    category: 'Deployment',
    experienceLevel: 'Intermediate (Proficient)',
    subtitle: 'Code collaboration and repository management',
    icon: 'Github',
    isPublished: true,
  },
  {
    id: 'tech-vercel',
    name: 'Vercel',
    category: 'Deployment',
    experienceLevel: 'Intermediate (Proficient)',
    subtitle: 'Modern web deployment and hosting',
    icon: 'Globe',
    isPublished: true,
  },
];

export const POSTER_CATEGORIES = [
  'Business',
  'Promotional',
  'Event',
  'Social Media',
  'Product',
  'Festival',
  'Food & Restaurant',
  'Personal Branding',
] as const;

export const WEBSITE_CATEGORIES = [
  'Business',
  'Landing Page',
  'Portfolio',
  'E-Commerce',
  'Restaurant',
  'Custom Web App',
] as const;

export const DASHBOARD_CATEGORIES = [
  'Business',
  'Sales',
  'Finance',
  'Marketing',
  'Education',
  'Operations',
  'KPI & Analytics',
] as const;

export const VIDEO_CATEGORIES = [
  'Reels',
  'Promotional',
  'Brand',
  'Product',
  'Business',
  'Event',
  'Cinematic',
  'Logo Reveal',
] as const;

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-rest-web',
    title: 'Aura Dining - Restaurant Web Presence',
    category: 'Websites',
    subcategory: 'Restaurant',
    shortDescription: 'Modern, responsive dining portal with interactive digital menu and instant table booking enquiry.',
    longDescription: 'Designed and engineered a full-featured web experience for Aura Dining. Includes a smooth table booking reservation enquiry system, interactive food menu filtered by dietary preferences, and integrated Google Maps location guidance.',
    requirement: 'Needed a modern online presence to showcase signature dishes, share location details, and enable direct table booking inquiries.',
    whatWeDid: 'Designed bespoke UI/UX in Figma, developed high-speed responsive React website, and implemented mobile-first booking interface.',
    result: 'Faster customer access, 100% mobile-friendly dining menu, and streamlined booking inquiries.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    tags: ['React', 'Tailwind CSS', 'Figma', 'Responsive Design'],
    client: 'Aura Dining',
    year: '2026',
    isFeatured: true,
    features: [
      'Instant online table reservation inquiry',
      'Interactive filtered digital food & beverage menu',
      'Location and operating hours integration',
      'Mobile-optimized touch experience',
    ],
    toolsUsed: ['React', 'Tailwind CSS', 'Figma', 'Vite'],
  },
  {
    id: 'proj-sales-dash',
    title: 'Retail Sales & Revenue Dashboard',
    category: 'Dashboards',
    subcategory: 'Sales',
    shortDescription: 'Interactive Power BI dashboard tracking monthly revenue, profit margins, and regional sales velocity.',
    longDescription: 'Engineered an executive data dashboard digesting transaction datasets into clear, actionable KPI visuals. Features automated Power Query pipelines, dynamic slicers, and margin comparison models.',
    requirement: 'Messy multi-sheet Excel files made tracking monthly revenue trends and regional margins slow and error-prone.',
    whatWeDid: 'Cleaned and structured data using Power Query, built automated DAX calculated measures, and crafted interactive visual reports.',
    result: 'Reduced reporting preparation time from hours to seconds with instant executive visibility.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    tags: ['Power BI', 'Excel', 'Power Query', 'DAX', 'Analytics'],
    client: 'Retail Distribution Partner',
    year: '2026',
    isFeatured: true,
    features: [
      'Interactive monthly trend forecasting',
      'Dynamic multi-region revenue comparison slicers',
      'Automated inventory turn alerts',
      'One-click PDF visual export',
    ],
    toolsUsed: ['Power BI', 'Excel Power Query', 'DAX'],
  },
  {
    id: 'proj-watch-poster',
    title: 'Chronos Luxe - Commercial Product Poster',
    category: 'Design',
    subcategory: 'Product',
    shortDescription: 'High-impact typographic promotional poster for a luxury horology timepiece with dark metallic aesthetics.',
    longDescription: 'Created a captivating advertisement poster for Chronos Luxe featuring multi-layer lighting adjustments, micro-detail shadow composition, and premium typography.',
    requirement: 'Client needed a high-resolution marketing visual for social media campaigns and printed event banners.',
    whatWeDid: 'Subject isolation, advanced lighting retouching, high-contrast typography hierarchy, and print color calibration.',
    result: 'Striking social media engagement and print-ready 300 DPI master graphics.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    tags: ['Graphic Design', 'Photoshop', 'Typography', 'Poster Design'],
    client: 'Chronos Horology',
    year: '2026',
    isFeatured: true,
    features: [
      'Multi-pass lighting composition',
      'Ultra-high 300 DPI print-ready layout',
      'Social media optimized 1:1 and 9:16 aspect ratios',
      'Custom vector typography insignia',
    ],
    toolsUsed: ['Adobe Photoshop', 'Figma', 'Illustrator'],
  },
  {
    id: 'proj-reels-suite',
    title: 'Short-Form Social Video & Reels Suite',
    category: 'Video Editing',
    subcategory: 'Reels',
    shortDescription: 'High-converting vertical short-form video package with kinetic captions and trending sound design.',
    longDescription: 'Created a suite of engaging vertical video edits for social media. Optimized for Instagram Reels and YouTube Shorts with hook-driven opening frames, animated pop-up captions, and sound effects.',
    requirement: 'Raw smartphone footage needed to be transformed into punchy, high-retention social reels with subtitles.',
    whatWeDid: 'Fast pacing cut, synchronized background beats, custom animated captions, sound effects, and color vibrance grading.',
    result: 'Increased viewer watch time and sharp visual consistency across Instagram & Shorts.',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
    tags: ['Reels', 'Shorts', 'Video Editing', 'CapCut Pro', 'Sound Design'],
    client: 'Creative Brand Launch',
    year: '2026',
    isFeatured: true,
    features: [
      'Hook-oriented 3-second opening cuts',
      'Animated word-by-word kinetic subtitle captions',
      'Trending audio beat matching & SFX hits',
      '9:16 vertical ratio optimized for mobile feeds',
    ],
    toolsUsed: ['Premiere Pro', 'DaVinci Resolve', 'CapCut Pro'],
  },
  {
    id: 'proj-biz-dash',
    title: 'Automated Excel Financial Health Model',
    category: 'Dashboards',
    subcategory: 'Finance',
    shortDescription: 'Automated Excel financial monitoring workbook tracking monthly cashflow, expenses, and profit margins.',
    longDescription: 'Built an organized financial tracking system in Microsoft Excel with VBA automation and dynamic pivot slicers to monitor business expenses and quarterly margins.',
    requirement: 'Manual calculation of expenses and income led to reconciliation delays at the end of each month.',
    whatWeDid: 'Designed automated formula models, dynamic pivot charts, and intuitive data entry sheets with VBA reset macros.',
    result: 'Replaced manual math with real-time automated expense tracking and instant financial overview.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    tags: ['Excel VBA', 'Financial Modeling', 'Pivot Tables', 'Automation'],
    client: 'Commercial Enterprise',
    year: '2026',
    isFeatured: false,
    features: [
      'Automated expense categorizer',
      'Dynamic month-over-month variance charts',
      'One-click macro data summary',
    ],
    toolsUsed: ['Microsoft Excel', 'VBA Macros', 'Power Query'],
  },
  {
    id: 'proj-tech-fest',
    title: 'FutureX Tech Summit - Event Campaign Poster',
    category: 'Design',
    subcategory: 'Event',
    shortDescription: 'Futuristic event poster and promotional suite with vibrant neon gradient aesthetics.',
    longDescription: 'Promotional visual poster designed for college and tech community conferences to maximize registrations with bold typography and modern layout.',
    requirement: 'Needed a vibrant promotional graphic to attract attendees across WhatsApp groups and campus notice boards.',
    whatWeDid: 'Crafted 3D-styled typography, vibrant gradient color palette, and high-visibility event date/schedule hierarchy.',
    result: 'High viral sharing across digital channels and crisp physical poster printouts.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    tags: ['Graphic Design', 'Poster', 'Event Branding', 'Illustrator'],
    client: 'Tech Summit Organizer',
    year: '2026',
    isFeatured: false,
    features: [
      'High-contrast event date & speaker block',
      'WhatsApp flyer & Instagram post variants',
      'Vector ready for flex and print banners',
    ],
    toolsUsed: ['Adobe Illustrator', 'Photoshop', 'Figma'],
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Karthik R.',
    role: 'Business Owner',
    company: 'Chennai, Tamil Nadu',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    content: 'SM DIGITAL STUDIO built our business website and promotional graphics with extreme attention to detail. Fast communication on WhatsApp and transparent pricing throughout.',
    rating: 5,
    projectType: 'Website & Poster Design',
  },
  {
    id: 'test-2',
    name: 'Praveen Kumar',
    role: 'Operations Lead',
    company: 'Coimbatore, Tamil Nadu',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    content: 'The automated Excel workbook and Power BI sales report made our weekly reviews 10x faster. Clean layout and simple formulas that anyone on our team can use.',
    rating: 5,
    projectType: 'Dashboard Development',
  },
  {
    id: 'test-3',
    name: 'Suresh M.',
    role: 'Content Creator',
    company: 'Tamil Nadu',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80',
    content: 'Awesome video editing for my Instagram reels! The pacing, sound effects, and animated captions matched exactly what I wanted. Delivered on time via Google Drive.',
    rating: 5,
    projectType: 'Video Editing',
  },
];

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: 'serv-web-dev',
    title: 'Website Development',
    category: 'Websites',
    shortDesc: 'Modern, responsive websites designed to strengthen your brand, engage customers, and support business growth.',
    fullDesc: 'Modern digital experiences. We engineer clean, fast, and responsive websites designed to establish your digital presence, engage target audiences, and drive business growth.',
    iconName: 'Code2',
    deliverables: [
      'Landing Pages',
      'Business Websites',
      'Portfolio Websites',
      'Corporate Websites',
      'Custom Web Applications',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'TypeScript', 'SEO Optimization'],
    idealFor: ['Growing Businesses', 'Startups', 'Entrepreneurs', 'Professionals', 'Local Brands'],
  },
  {
    id: 'serv-dash-dev',
    title: 'Dashboard Development',
    category: 'Dashboards',
    shortDesc: 'Transform business data into clear, interactive dashboards that help you monitor performance and make informed decisions.',
    fullDesc: 'Data-driven business intelligence. We convert messy spreadsheet data and metrics into clear, interactive visual dashboards across Excel, Power BI, and Tableau.',
    iconName: 'LayoutDashboard',
    deliverables: [
      'Excel Automation & Interactive Dashboards',
      'Power BI Business Intelligence Dashboards',
      'Tableau Data Visualization',
      'KPI & Executive Dashboards',
      'Automated Reporting Solutions',
    ],
    technologies: ['Microsoft Excel', 'Power BI', 'Tableau', 'Power Query', 'DAX'],
    idealFor: ['Business Owners', 'Finance Teams', 'Operations', 'Sales Managers', 'Executives'],
  },
  {
    id: 'serv-graphic-design',
    title: 'Poster & Graphic Design',
    category: 'Design',
    shortDesc: 'Professional visual designs created to communicate your message clearly and build a stronger brand presence.',
    fullDesc: 'Visuals that communicate. We design impactful promotional posters, social media campaign creatives, and marketing collateral that enhance your visual brand identity.',
    iconName: 'Palette',
    deliverables: [
      'Advertisement & Promotional Posters',
      'Business & Corporate Flyers',
      'Social Media Creatives',
      'Event & Campaign Designs',
      'Marketing Collateral',
    ],
    technologies: ['Adobe Photoshop', 'Adobe Illustrator', 'Figma', 'Print Preparation'],
    idealFor: ['Businesses', 'Brands', 'Event Organizers', 'Retailers', 'Creators'],
  },
  {
    id: 'serv-video-editing',
    title: 'Video Editing & Motion',
    category: 'Video Editing',
    shortDesc: 'Engaging video content crafted with professional editing, motion graphics, and sound design for digital platforms and brand communication.',
    fullDesc: 'Stories brought to life. We produce engaging video content tailored for social platforms and marketing campaigns with sound design, color correction, and motion elements.',
    iconName: 'Film',
    deliverables: [
      'Instagram Reels & YouTube Shorts',
      'Promotional & Commercial Videos',
      'Brand & Product Videos',
      'Motion Graphics',
      'YouTube Videos & Thumbnails',
    ],
    technologies: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Sound Design', 'Color Grading'],
    idealFor: ['Content Creators', 'Brands', 'Businesses', 'Marketing Agencies', 'Influencers'],
  },
];

export const PRICING_DATA: PricingPlan[] = [
  // 01 — Basic Poster
  {
    id: 'price-post-basic',
    title: 'Basic Poster',
    category: 'Design',
    tier: 'Basic',
    price: '₹299',
    deliveryTime: '1–2 Working Days',
    revisions: '1 Revision',
    description:
      'A professional promotional poster designed for social media, announcements, and simple business promotions.',
    features: [
      '1 High-Resolution Poster',
      'JPG & PNG Formats',
      'Social Media Ready',
      'Standard Design Layout',
      '1 Revision',
      'Final Design File',
    ],
  },
  // 02 — Standard Campaign
  {
    id: 'price-post-std',
    title: 'Standard Campaign',
    category: 'Design',
    tier: 'Standard',
    popular: true,
    price: '₹999',
    deliveryTime: '2–3 Working Days',
    revisions: '2 Revisions',
    description:
      'A creative poster package designed for promotional campaigns, events, products, and business marketing.',
    features: [
      '3 Poster Designs',
      'Multiple Social Media Sizes',
      'Photo Editing & Retouching',
      'Print & Digital Ready',
      'Consistent Campaign Style',
      '2 Revisions',
      'Final Design Files',
    ],
  },
  // 03 — Premium Brand Campaign
  {
    id: 'price-post-prem',
    title: 'Premium Brand Campaign',
    category: 'Design',
    tier: 'Premium',
    price: '₹2,499',
    deliveryTime: '3–5 Working Days',
    revisions: '3 Revisions',
    description:
      'A complete creative package for businesses launching campaigns, products, offers, or important brand promotions.',
    features: [
      '5 Promotional Posters',
      'Social Media Creative Set',
      'Advanced Photo Editing',
      'Campaign Visual Direction',
      'Print & Digital Formats',
      '3 Revisions',
      'Editable Source Files',
    ],
  },

  // 04 — Landing Page
  {
    id: 'price-web-landing',
    title: 'Landing Page',
    category: 'Websites',
    tier: 'Basic',
    price: '₹3,999',
    deliveryTime: '3–5 Working Days',
    revisions: '1 Revision Round',
    description:
      'A focused, responsive one-page website for businesses, products, services, campaigns, or personal brands.',
    features: [
      'Custom One-Page Website',
      'Mobile Responsive Design',
      'Contact / Enquiry Form',
      'Basic SEO Setup',
      'Social Media Integration',
      'Deployment Assistance',
      '1 Revision Round',
    ],
  },
  // 05 — Business Website
  {
    id: 'price-web-biz',
    title: 'Business Website',
    category: 'Websites',
    tier: 'Standard',
    popular: true,
    price: '₹7,999',
    deliveryTime: '7–10 Working Days',
    revisions: '2 Revision Rounds',
    description:
      'A professional multi-page website designed to establish your business online and provide customers with a clear digital experience.',
    features: [
      'Up to 5 Pages',
      'Responsive Design',
      'Contact & Enquiry Forms',
      'Google Maps Integration',
      'Social Media Integration',
      'Basic SEO Setup',
      'Website Deployment',
      '2 Revision Rounds',
    ],
  },
  // 06 — Advanced Website
  {
    id: 'price-web-custom',
    title: 'Advanced Website',
    category: 'Websites',
    tier: 'Premium',
    price: '₹14,999+',
    deliveryTime: '10–20 Working Days',
    revisions: '3 Revision Rounds',
    description:
      'A customized website for businesses requiring advanced functionality, integrations, and a more tailored digital experience.',
    features: [
      'Custom Page Structure',
      'Advanced UI & Animations',
      'Forms & Integrations',
      'API / Database Integration',
      'Custom Features',
      'SEO & Performance Optimization',
      'Deployment Assistance',
      '3 Revision Rounds',
    ],
  },

  // 07 — Excel Dashboard
  {
    id: 'price-dash-excel',
    title: 'Excel Dashboard',
    category: 'Dashboards',
    tier: 'Basic',
    price: '₹1,999',
    deliveryTime: '2–4 Working Days',
    revisions: '1 Revision',
    description:
      'A clean and interactive Excel dashboard designed to organize business data and make important information easier to understand.',
    features: [
      'Interactive Dashboard',
      'Charts & Visualizations',
      'Pivot Tables & Slicers',
      'Basic Data Cleaning',
      'Data Entry Structure',
      'Basic Automation',
      '1 Revision',
    ],
  },
  // 08 — Power BI Dashboard
  {
    id: 'price-dash-pbi',
    title: 'Power BI Dashboard',
    category: 'Dashboards',
    tier: 'Standard',
    popular: true,
    price: '₹3,999',
    deliveryTime: '4–7 Working Days',
    revisions: '2 Revisions',
    description:
      'An interactive Power BI dashboard that transforms business data into clear visual reports and useful performance insights.',
    features: [
      'Interactive Power BI Report',
      'Multiple Dashboard Views',
      'KPI Cards',
      'Data Transformation',
      'Basic DAX Measures',
      'Custom Visualizations',
      'Dashboard Design',
      '2 Revisions',
    ],
  },
  // 09 — Advanced Analytics Dashboard
  {
    id: 'price-dash-tab',
    title: 'Advanced Analytics Dashboard',
    category: 'Dashboards',
    tier: 'Premium',
    price: '₹6,999+',
    deliveryTime: '7–12 Working Days',
    revisions: '3 Revisions',
    description:
      'A customized analytics dashboard for businesses requiring deeper reporting, multiple data sources, and advanced performance tracking.',
    features: [
      'Multi-Page Dashboard',
      'Multiple Data Sources',
      'Advanced Calculations',
      'KPI & Performance Tracking',
      'Custom Visualizations',
      'Interactive Filters',
      'Reporting & Analysis',
      '3 Revisions',
    ],
  },

  // 10 — Social Reels & Shorts
  {
    id: 'price-video-reels',
    title: 'Social Reels & Shorts',
    category: 'Video Editing',
    tier: 'Basic',
    price: '₹499',
    deliveryTime: '1–2 Working Days',
    revisions: '1 Revision',
    description:
      'Short-form video editing designed for Instagram Reels, YouTube Shorts, and other social media platforms.',
    features: [
      '1 Short Video',
      'Up to 60 Seconds',
      'Clean Cuts & Transitions',
      'Captions / Subtitles',
      'Background Music',
      'Basic Sound Effects',
      '1080×1920 Export',
      '1 Revision',
    ],
  },
  // 11 — Promotional Video
  {
    id: 'price-video-commercial',
    title: 'Promotional Video',
    category: 'Video Editing',
    tier: 'Standard',
    popular: true,
    price: '₹1,999',
    deliveryTime: '3–5 Working Days',
    revisions: '2 Revisions',
    description:
      'Professional promotional video editing for businesses, products, services, events, and digital campaigns.',
    features: [
      'Up to 2–3 Minute Video',
      'Professional Video Editing',
      'Transitions & Effects',
      'Basic Color Correction',
      'Music & Sound Effects',
      'Text & Motion Elements',
      'Multiple Format Export',
      '2 Revisions',
    ],
  },
  // 12 — Brand & Cinematic Video
  {
    id: 'price-video-motion',
    title: 'Brand & Cinematic Video',
    category: 'Video Editing',
    tier: 'Premium',
    price: '₹3,999+',
    deliveryTime: '5–7 Working Days',
    revisions: '3 Revisions',
    description:
      'A premium video editing package for brand promotions, launches, campaigns, and cinematic digital content.',
    features: [
      'Advanced Video Editing',
      'Professional Color Grading',
      'Motion Graphics',
      'Sound Design',
      'Custom Titles & Graphics',
      'Social Media Versions',
      'High-Quality Final Export',
      '3 Revisions',
    ],
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    stepNumber: 1,
    title: 'Discovery & Consultation',
    subtitle: 'Requirement Understanding',
    description:
      'We begin by understanding your business goals, target audience, project requirements, and expected outcomes. This helps us define the right direction before work begins.',
    duration: 'Day 1',
    deliverables: ['Requirement Brief', 'Project Scope', 'Initial Timeline Estimate'],
    icon: 'MessageSquare',
  },
  {
    stepNumber: 2,
    title: 'Strategy & Planning',
    subtitle: 'Project Architecture',
    description:
      'We translate the requirements into a practical project structure, defining the content, functionality, user flow, data requirements, and technical approach.',
    duration: 'Days 2–3',
    deliverables: ['Project Structure', 'User Flow / Content Structure', 'Technical or Data Blueprint'],
    icon: 'Compass',
  },
  {
    stepNumber: 3,
    title: 'Creative Design',
    subtitle: 'Visual Direction',
    description:
      'We develop the visual direction of the project with attention to layout, typography, visual hierarchy, branding, and user experience.',
    duration: 'Days 4–6',
    deliverables: ['High-Fidelity Design Concepts', 'Typography & Visual System', 'Design Review & Approval'],
    icon: 'Palette',
  },
  {
    stepNumber: 4,
    title: 'Development & Production',
    subtitle: 'Build & Implementation',
    description:
      'Once the direction is approved, we turn the design and requirements into the final solution using appropriate technologies, tools, and production workflows.',
    duration: 'Days 7–12',
    deliverables: ['Working Project Build', 'Functional Features / Dashboard', 'Production-Ready Assets'],
    icon: 'Code2',
  },
  {
    stepNumber: 5,
    title: 'Quality Assurance',
    subtitle: 'Testing & Refinement',
    description:
      'We review the completed work for functionality, responsiveness, visual consistency, usability, and accuracy before preparing it for delivery.',
    duration: 'Days 13–14',
    deliverables: ['Functionality Review', 'Responsive & Compatibility Check', 'Final Refinements'],
    icon: 'CheckCircle2',
  },
  {
    stepNumber: 6,
    title: 'Launch & Delivery',
    subtitle: 'Final Handover',
    description:
      'We complete the final handover, publish the approved website or deliver the completed creative and analytics assets according to the agreed project scope.',
    duration: 'Launch / Delivery Day',
    deliverables: ['Live Website / Final Deliverables', 'Project Assets', 'Handover Documentation'],
    icon: 'Rocket',
  },
  {
    stepNumber: 7,
    title: 'Post-Launch Support',
    subtitle: 'Support & Continuity',
    description:
      'Our relationship doesn\'t have to end at delivery. Depending on the selected package, we provide post-delivery assistance, updates, maintenance, and guidance when needed.',
    duration: 'After Delivery',
    deliverables: ['Post-Delivery Assistance', 'Minor Updates / Support', 'Maintenance Options'],
    icon: 'ShieldCheck',
  },
];

export const FAQS_DATA: FaqItem[] = [
  // 1. General
  {
    id: 'faq-gen-1',
    question: 'What services does SM DIGITAL STUDIO offer?',
    answer:
      'We provide website development, dashboard development, graphic and poster design, and professional video editing.',
    category: 'General',
  },
  {
    id: 'faq-gen-2',
    question: 'Do you work with clients remotely?',
    answer:
      'Yes. SM DIGITAL STUDIO operates online, allowing us to work with clients remotely and manage projects digitally from start to finish.',
    category: 'General',
  },
  {
    id: 'faq-gen-3',
    question: 'How do I start a project?',
    answer:
      "Simply contact us or submit a project enquiry through our website. We'll understand your requirements and discuss the next steps.",
    category: 'General',
  },

  // 2. Pricing & Packages
  {
    id: 'faq-price-1',
    question: 'How much do your services cost?',
    answer:
      'Pricing depends on the type, scope, features, and requirements of your project. Our packages provide starting prices, and you can request a customized quote for your exact requirements.',
    category: 'Pricing & Packages',
  },
  {
    id: 'faq-price-2',
    question: 'Can I request a custom package?',
    answer:
      'Yes. We can combine different services and create a package based on your business goals, requirements, and budget.',
    category: 'Pricing & Packages',
  },
  {
    id: 'faq-price-3',
    question: 'Can I get multiple services for one project?',
    answer:
      'Yes. You can combine services such as website development, posters, video editing, and dashboards into one customized project.',
    category: 'Pricing & Packages',
  },

  // 3. Project & Delivery
  {
    id: 'faq-del-1',
    question: 'How long does a project take?',
    answer:
      "Delivery time depends on the type, complexity, and scope of the project. We'll discuss and confirm the expected timeline before work begins.",
    category: 'Project & Delivery',
  },
  {
    id: 'faq-del-2',
    question: 'Do you provide revisions?',
    answer:
      'Yes. Revisions are included according to the selected package and the project scope agreed upon before starting.',
    category: 'Project & Delivery',
  },
  {
    id: 'faq-del-3',
    question: 'What happens after I approve the project?',
    answer:
      'Once the requirements and scope are confirmed, we begin the project according to the agreed plan and keep you updated throughout the process.',
    category: 'Project & Delivery',
  },

  // 4. Website Development
  {
    id: 'faq-web-1',
    question: 'Can you help with website hosting and deployment?',
    answer:
      'Yes. We can assist with website deployment and the technical setup required to make your website live.',
    category: 'Website Development',
  },
  {
    id: 'faq-web-2',
    question: 'Can you build a website according to my business requirements?',
    answer:
      'Yes. We can create a website based on your business, target audience, content, functionality, and design requirements.',
    category: 'Website Development',
  },

  // 5. Dashboards & Analytics
  {
    id: 'faq-dash-1',
    question: 'Do you create business dashboards?',
    answer:
      'Yes. We create interactive dashboards using Microsoft Excel, Power Query, Power BI, and Tableau, depending on the project requirements.',
    category: 'Dashboards & Analytics',
  },
  {
    id: 'faq-dash-2',
    question: 'Can you work with my existing business data?',
    answer:
      'Yes. We can work with suitable existing data sources and help organize, transform, and visualize the information into a more useful dashboard.',
    category: 'Dashboards & Analytics',
  },

  // 6. Design & Video
  {
    id: 'faq-media-1',
    question: 'Can you create promotional content for my business?',
    answer:
      'Yes. We create posters, social media creatives, promotional graphics, reels, and video content designed around your business and campaign requirements.',
    category: 'Design & Video',
  },
  {
    id: 'faq-media-2',
    question: 'Can you create content for social media?',
    answer:
      'Yes. We can create platform-ready visual and video content for social media campaigns, promotions, announcements, and brand communication.',
    category: 'Design & Video',
  },

  // 7. Support
  {
    id: 'faq-sup-1',
    question: 'Do you provide support after delivery?',
    answer:
      'Yes. Post-delivery assistance can be provided depending on the project scope and selected support arrangement.',
    category: 'Support',
  },
  {
    id: 'faq-sup-2',
    question: 'Can I request updates or improvements later?',
    answer:
      'Yes. Additional updates, improvements, and new features can be discussed and quoted separately based on your requirements.',
    category: 'Support',
  },
];

