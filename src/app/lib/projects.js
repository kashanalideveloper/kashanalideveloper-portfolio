// src/app/lib/projects.js
// Central project data — reused by the home Projects section, the /projects page, and dynamic project detail pages.

export const LIVE_DEMO_URL_PLACEHOLDER = "https://your-project-live-demo.com";

export const PROJECT_DATA = [
  {
    title: "SANEM — National Employment Fair",
    slug: "sanem-national-employment-fair",
    category: "Employment Platform",
    description:
      "A digital home for Niger's Salon National de l'Emploi, connecting job seekers, employers, and career opportunities.",
    longDescription:
      "SANEM is a web experience for Niger's national employment fair. It introduces the event and guides visitors to job-seeker and recruiter journeys, while highlighting employment, training, and professional networking.",
    liveDemo: "https://sane-kappa.vercel.app/",
    github: "",
    image: "/sanem-project.png",
    technologies: ["Next.js", "Responsive Design", "Frontend Development"],
    features: [
      "Clear entry points for job seekers and recruiters",
      "Event information for employment, training, and professional networking",
      "Prominent calls to participate and explore opportunities",
      "Responsive layout for mobile and desktop visitors",
    ],
    challenge:
      "Making a national employment event easy to understand and navigate for job seekers, recruiters, and partners.",
    solution:
      "Structured the landing page around clear audience journeys, concise event messaging, and highly visible participation and opportunity links.",
  },
  {
    title: "Saim Tailor Management CMS",
    slug: "saim-tailor-management-cms",
    category: "Full-Stack Web App",
    description: "A comprehensive tailor shop management and CMS platform for tracking orders, customer measurements, invoices, and business workflows.",
    longDescription: "Saim Tailor Management CMS is an end-to-end software solution designed specifically for tailoring businesses and apparel shops. It streamlines order management, customer measurements, billing, inventory, and staff workflow coordination with an intuitive dashboard and secure backend architecture.",
    liveDemo: "https://oraclestailor-cms.onrender.com/",
    github: "https://github.com/kashanalideveloper/saim-tailor",
    image: "/tailor-software.PNG",
    technologies: ["React.js", "Node.js", "Express", "Tailwind CSS", "Database CMS"],
    features: [
      "Order tracking and customer measurement profiles",
      "Automated invoice generation and billing records",
      "Inventory and fabric stock management",
      "Responsive admin dashboard with real-time analytics",
    ],
    challenge: "Tailoring businesses struggle with manual paper records, lost measurements, and disorganized order tracking.",
    solution: "Built a centralized web-based CMS that digitizes customer profiles, order workflows, and status updates for maximum operational efficiency.",
  },
  {
    title: "Source Guy Project",
    slug: "source-guy-project",
    category: "Web Application",
    description: "A modern web application featuring clean architecture, responsive layouts, and robust interactive functionality.",
    longDescription: "Source Guy Project is a sleek, modern web platform designed to provide an exceptional user experience, fast page loads, and seamless navigation across all devices.",
    liveDemo: "https://source-guy-project.vercel.app/",
    github: "https://github.com/kashanalideveloper/source-guy-project",
    image: "/source-guy.PNG",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    features: ["Responsive Design", "Modern UI/UX", "High Performance Optimization"],
    challenge: "Developing a scalable, high-speed web interface with clean component architecture.",
    solution: "Leveraged Next.js and Tailwind CSS to ensure instant page transitions and robust responsiveness.",
  },
  {
    title: "Gothm Project",
    slug: "gothm-project",
    category: "Web Application",
    description: "A modern web project showcasing clean UI and interactive functionality.",
    longDescription: "Gothm Project is a sleek web application focused on providing a streamlined user experience with modern design principles and responsive layouts.",
    liveDemo: "https://gothm-project.vercel.app/",
    github: "https://github.com/kashanalideveloper/gothm-project",
    image: "/gothm-project.png",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    features: ["Responsive Design", "Interactive UI", "Optimized Performance"],
    challenge: "Creating a highly interactive and aesthetically pleasing web interface.",
    solution: "Leveraged modern frontend frameworks to ensure smooth interactions and performant delivery.",
  },
  {
    title: "UNGE Medical Cannabis Website",
    slug: "unge-medical-cannabis-website",
    category: "Corporate Website",
    description:
      "A bold, science-led website for UNGE, presenting its medical cannabis focus through a refined visual identity, product pages, and clear company information.",
    longDescription:
      "The UNGE website introduces a medical cannabis company focused on science, health, and innovation. Its dark, editorial visual direction pairs strong typography with botanical imagery, while the navigation gives visitors direct paths to the company's science, products, innovation, and contact information.",
    liveDemo: "https://unge-project.vercel.app/",
    github: "https://github.com/kashanalideveloper/unge-project",
    image: "/unge-project.png",
    technologies: ["Corporate Website", "Responsive Design", "Frontend Development"],
    features: [
      "Distinctive dark visual identity with botanical imagery",
      "Dedicated navigation for science, products, innovation, and company information",
      "Prominent contact and company introduction calls to action",
      "Responsive, editorial-style page composition",
    ],
    challenge:
      "Presenting a science-oriented medical cannabis brand with a confident visual identity while keeping key information and navigation easy to find.",
    solution:
      "Created a focused corporate web experience that pairs high-contrast typography and atmospheric imagery with clear content sections and direct navigation.",
  },
  {
    title: "Oracles Force",
    slug: "oracles-force",
    category: "React.js Stack",
    description:
      "Oracles Force is an IT company providing professional Web Development and WordPress solutions to help businesses build a strong online presence.",
    longDescription:
      "Oracles Force is a comprehensive corporate web platform built for a dynamic IT service provider. It features high-performance React.js architecture, interactive service showcases, case studies, responsive navigation, integrated Mapbox components, and streamlined contact workflows to drive high-converting B2B leads.",
    liveDemo: "https://oraclesforce.com/",
    github: "https://github.com/kashanali-dev/oracles-force",
    image: "/oracles.webp",
    technologies: ["React.js", "Context API", "Tailwind CSS", "Mapbox", "Node.js"],
    features: [
      "Dynamic service catalog with interactive pricing and inquiry modals",
      "Integrated Mapbox location services for office headquarters",
      "Optimized performance with lazy-loaded components and assets",
      "Fully responsive layout engineered with Tailwind CSS",
    ],
    challenge:
      "The client needed a lightning-fast, highly scalable web presence that could clearly communicate diverse IT services while maintaining top-tier Core Web Vitals scores.",
    solution:
      "Built a component-driven React application with robust state management, streamlined asset delivery, and modern CSS architecture for instant page transitions.",
  },
  {
    title: "Kofi Ofori-Mensah Portfolio",
    slug: "kofi-ofori-mensah-portfolio",
    category: "Frontend Core",
    description:
      "Kofi Ofori-Mensah works at the intersection of digital marketing, neurodiversity, and platform ethics.",
    longDescription:
      "A sophisticated personal branding and thought-leadership portfolio for Kofi Ofori-Mensah. Designed with meticulous attention to typography, colour theory, and accessibility standards, the platform showcases professional milestones, philosophical essays, interactive data charts, and publication archives.",
    liveDemo: "https://kofi-portfolio-lyart.vercel.app/",
    github: "https://github.com/kashanali-dev/Kofi-Portfolio",
    image: "/kofi.webp",
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "Chart.js", "Zustand"],
    features: [
      "Strict TypeScript type safety for robust component props and state",
      "Interactive data visualizations powered by Chart.js",
      "Zustand state management for smooth interactive preferences",
      "Fully accessible WCAG-compliant markup and color contrast",
    ],
    challenge:
      "Balancing rich qualitative storytelling with quantitative data dashboards while maintaining an elegant, minimalist aesthetic.",
    solution:
      "Leveraged TypeScript and modular Tailwind design tokens to construct a modular, lightning-fast portfolio with seamless dark/light adaptation.",
  },
  {
    title: "TerraMore Paginas UE",
    slug: "terramore-paginas-ue",
    category: "Web Application",
    description:
      "A modern modular health analytics system featuring state retention orchestration, responsive fluid layout mechanics, and beautifully structured atomic UI design tokens.",
    longDescription:
      "TerraMore Paginas UE is an advanced web application designed for health analytics and data management. It orchestrates complex state retention across multi-step workflows, delivers responsive fluid layouts, and employs atomic UI design principles for unmatched maintainability and user experience.",
    liveDemo: "https://terramore-update.vercel.app/",
    github: "https://github.com/kashanali-dev/terramore-update",
    image: "/terramore.webp",
    technologies: ["React.js", "Framer Motion", "Tailwind CSS", "Firebase", "REST API"],
    features: [
      "Fluid state retention orchestration across analytics modules",
      "Smooth physics-based UI animations with Framer Motion",
      "Real-time database synchronization via Firebase backend",
      "Comprehensive REST API integration for dynamic reporting",
    ],
    challenge:
      "Handling high-frequency state updates and real-time data synchronization without compromising UI responsiveness.",
    solution:
      "Implemented optimized React context hooks and efficient memoization strategies paired with Firebase real-time listeners.",
  },
  {
    title: "Task Management System",
    slug: "task-management-system",
    category: "Full-Stack Web App",
    description:
      "A modern task management and team productivity system for organizing workflows, tracking project milestones, and collaborating in real time.",
    longDescription:
      "The Task Management System is a robust web application designed to help teams streamline daily operations, assign tasks, monitor progress via interactive Kanban boards, and meet project deadlines efficiently with secure authentication and real-time database synchronization.",
    liveDemo: "https://task-managenment-system.vercel.app/",
    github: "",
    image: "/taskmaganmenttool.png",
    technologies: ["React.js", "Next.js", "Tailwind CSS", "REST API", "Database"],
    features: [
      "Interactive task boards and workflow status pipelines",
      "Team member assignment and priority tagging",
      "Real-time progress tracking and completion analytics",
      "Secure user authentication and responsive layout",
    ],
    challenge:
      "Building a frictionless drag-and-drop or status-update workflow that keeps teams synchronized across multiple devices without latency.",
    solution:
      "Engineered an optimized React component state architecture paired with responsive Tailwind UI layouts and fast API routing.",
  },
];
