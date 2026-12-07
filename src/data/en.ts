import type { Content } from "./profile";

// English copy. Must match docs/cv/Sebastian-Moreno-Fullstack-EN.pdf.
export const en: Content = {
  ogLocale: "en_US",
  keywords: [
    "Fullstack Developer",
    "Applied AI",
    "RAG",
    "React",
    "Next.js",
    "Vue",
    "NestJS",
    "FastAPI",
    "React Native",
    "AWS",
    "Bogotá",
  ],
  role: "Fullstack Developer",
  location: "Bogotá, Colombia",
  cv: "/assets/CVSebastianMoreno-EN.pdf",
  tagline:
    "I build web and mobile apps with FastAPI, NestJS, React and Vue, add AI on real-world data (RAG and agents) and lead teams to take them to production.",
  about: [
    "I'm a fullstack developer with 4 years of production experience in TypeScript/Node·NestJS, Python/FastAPI, React/Vue and AWS.",
    "I specialize in building AI features on real-world data: RAG systems with MongoDB Vector Search and agents powered by OpenAI and Anthropic models.",
    "I also lead development teams on external client projects, with a consistent focus on performance and large-scale data optimization.",
  ],
  highlights: [
    { value: "4 years", label: "in production" },
    { value: "-50%", label: "data processing time" },
    { value: "-35%", label: "load time with pagination" },
  ],

  experience: [
    {
      role: "Semi Senior Developer",
      company: "E-dea Networks SAS",
      period: "Oct 2025 – Present",
      summary:
        "Bogotá, hybrid. Internal monitoring product with applied AI, and technical leadership on external client projects.",
      achievements: [
        "Built an internal monitoring platform with a FastAPI backend and a Vue frontend.",
        "Designed an AI assistant (RAG on MongoDB Vector Search, with user-selectable OpenAI and Anthropic models) that answers questions about each monitored node and summarizes which components are critical, which need review, and why. Used by 2 clients.",
        "Processed collections of ~20 million availability documents, which translate into 1–1.5 million anomalies, and surfaced them in dashboards through indexes and aggregations, cutting processing time by 50%.",
        "Implemented AI agents that send emails and manage the team's pending tasks.",
        "Lead 3 developers and have overseen 2 external client projects: task allocation, architecture decisions and quality control.",
        "Configured and hardened Apache servers on client infrastructure with security headers and protection directives.",
      ],
      stack: [
        "FastAPI",
        "Python",
        "Vue",
        "MongoDB",
        "MongoDB Vector Search",
        "OpenAI",
        "Anthropic",
        "Apache",
      ],
    },
    {
      role: "Fullstack Developer",
      company: "Bicycle Capital",
      period: "Aug 2022 – Jun 2025",
      summary:
        "Remote, part-time. Fullstack development of a mobile app, APIs, a data dashboard and cloud infrastructure.",
      achievements: [
        "Developed the product's React Native mobile app, focused on user experience and performance.",
        "Implemented Node.js/Express APIs with JWT authentication and pagination, reducing load times by 35%.",
        "Migrated databases to MongoDB Atlas, improving performance by 25%.",
        "Configured EC2 instances, load balancers and Route53 DNS on AWS.",
        "Built an Angular dashboard to visualize and filter data in real time.",
      ],
      stack: ["React Native", "Node.js", "Express", "Angular", "AWS", "MongoDB"],
    },
  ],

  // Professional case studies (private code / under NDA).
  caseStudies: [
    {
      title: "AI assistant for monitoring anomalies",
      context: "E-dea Networks",
      problem:
        "Monitoring produces 1–1.5 million anomalies, far too many to review by hand to decide what to fix first.",
      solution:
        "Designed a RAG assistant on MongoDB Vector Search, with user-selectable OpenAI and Anthropic models, that answers questions about each node; anomalies reach the dashboards through indexes and aggregations.",
      result: "Used by 2 clients: summarizes which components are critical, which need review, and why.",
      stack: ["RAG", "MongoDB Vector Search", "OpenAI", "Anthropic"],
    },
    {
      title: "Internal monitoring platform",
      context: "E-dea Networks",
      problem:
        "Availability collections of about 20 million documents took too long to process, so information reached the teams late.",
      solution:
        "Built the platform with a FastAPI backend and a Vue frontend, and optimized how that data is processed in MongoDB.",
      result: "Data processing time cut by 50%.",
      stack: ["FastAPI", "Vue", "MongoDB"],
    },
    {
      title: "Product mobile app and APIs",
      context: "Bicycle Capital",
      problem:
        "The product needed a smooth mobile app and secure APIs that would scale with more users and more data.",
      solution:
        "Developed the app in React Native and the APIs in Node.js/Express, with JWT authentication and pagination on the heaviest endpoints.",
      result: "Load times reduced by 35%.",
      stack: ["React Native", "Node.js", "Express", "JWT"],
    },
    {
      title: "Data migration and AWS infrastructure",
      context: "Bicycle Capital",
      problem: "The database and infrastructure could no longer keep up with the product's load.",
      solution:
        "Migrated the databases to MongoDB Atlas and configured EC2, load balancers and Route53 DNS.",
      result: "Database performance improved by 25%.",
      stack: ["AWS EC2", "Route53", "MongoDB Atlas"],
    },
    {
      title: "Server hardening for clients",
      context: "E-dea Networks",
      problem: "Client applications in production were exposed by default server configurations.",
      solution:
        "Configured Apache directly on each client's infrastructure and applied security headers and protection directives.",
      result: "Production applications hardened against common vulnerabilities.",
      stack: ["Apache", "HTTP headers", "Web security"],
    },
  ],

  // Open-source personal projects.
  sideProjects: [
    {
      title: "Blog API",
      description:
        "REST API for posts, users and comments with authentication, validation, Swagger and deployment on GCP.",
      stack: ["NestJS", "MongoDB", "Jest", "GCP"],
      github: "https://github.com/7Steng7/stengsBlogAPI",
    },
    {
      title: "Auth API with refresh tokens",
      description:
        "User management with secure login, refresh tokens, email-based password recovery and Jest tests.",
      stack: ["NestJS", "JWT", "Docker", "Nodemailer"],
      github: "https://github.com/7Steng7/Nestjs-token-refresh",
    },
    {
      title: "Projects and Tasks",
      description:
        "Angular project manager with protected routes, lazy loading, reactive forms and REST API integration.",
      stack: ["Angular", "Angular Material", "TypeScript"],
      github: "https://github.com/7Steng7/ProjectsAndTasks",
      demo: "https://projects-and-tasks-rho.vercel.app",
    },
    {
      title: "API Movies",
      description:
        "REST API for movies and users with filtering, pagination and a relational model documented in Postman.",
      stack: ["Node.js", "Express", "Sequelize", "MariaDB"],
      github: "https://github.com/7Steng7/Express-Movies",
    },
  ],

  stack: [
    {
      title: "Frontend & mobile",
      skills: ["TypeScript", "React", "Next.js", "Vue", "Angular", "React Native", "Tailwind CSS"],
    },
    { title: "Data", skills: ["MongoDB", "MySQL", "Firebase"] },
    {
      title: "Backend",
      skills: ["Node.js", "NestJS", "Express", "FastAPI", "Python", "JWT"],
    },
    { title: "Testing", skills: ["Jest", "pytest", "TDD", "Postman"] },
    {
      title: "AI",
      skills: ["RAG", "Agents", "MongoDB Vector Search", "OpenAI", "Anthropic"],
    },
    {
      title: "Cloud & DevOps",
      skills: ["AWS", "GCP", "Docker", "Apache", "Git"],
    },
  ],

  ui: {
    skipLink: "Skip to content",
    navLabel: "Main",
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      stack: "Stack",
      contact: "Contact",
    },
    openMenu: "Open menu",
    closeMenu: "Close menu",
    downloadCv: "Download CV",
    switchLang: { short: "ES", label: "Ver en español" },
    hero: { greeting: "Ahoy! I'm", viewProjects: "View projects", contact: "Contact me" },
    cannon: {
      label: "Fire the ship's cannon",
      hint: "What happens if you click?",
      found: "It's not a bug, it's an easter egg! ☠️",
    },
    about: {
      eyebrow: "The captain",
      title: "About me",
      portraitAlt: "Portrait of Sebastian Moreno in a pirate costume",
    },
    experience: {
      eyebrow: "Captain's log",
      title: "Experience",
      description: "Where I've worked and the results I've delivered.",
    },
    projects: {
      eyebrow: "Treasures found",
      title: "Featured projects",
      description:
        "Real cases from my professional work. The code is private, but the problem, the solution and the result can be told.",
      challenge: "Challenge",
      solution: "Solution",
      personal: "Personal projects",
      personalDescription: "Open source on GitHub.",
      codeLink: "Code",
      demoLink: "Demo",
      code: "GitHub code for",
      demo: "Demo of",
      carousel: {
        label: "Case studies",
        prev: "Previous case",
        next: "Next case",
        position: "Case {n} of {total}",
      },
    },
    stack: {
      eyebrow: "Arsenal",
      title: "Tech stack",
      description: "The tools I use to build, ship and maintain software in production.",
    },
    contact: {
      eyebrow: "Let's talk aboard!",
      title: "Got a project or an opening?",
      description:
        "I'm open to new opportunities as a fullstack developer. Write to me and I'll get back to you as soon as possible.",
      cvPdf: "CV (PDF)",
    },
    technologies: "Technologies",
    footer: "Built with Next.js and Tailwind CSS, and a bit of rum ☠️",
  },
};
