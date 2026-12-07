import type { Content } from "./profile";

// Textos en español. Debe decir lo mismo que docs/cv/Sebastian-Moreno-Fullstack-ES.pdf.
export const es: Content = {
  ogLocale: "es_CO",
  keywords: [
    "Desarrollador Fullstack",
    "IA aplicada",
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
  role: "Desarrollador Fullstack",
  location: "Bogotá, Colombia",
  cv: "/assets/CVSebastianMoreno.pdf",
  tagline:
    "Construyo aplicaciones web y móviles con FastAPI, NestJS, React y Vue, integro IA sobre datos reales (RAG y agentes) y lidero equipos para llevarlas a producción.",
  about: [
    "Soy desarrollador fullstack con 4 años de experiencia en producción con TypeScript/Node·NestJS, Python/FastAPI, React/Vue y AWS.",
    "Me especializo en integrar IA sobre datos reales: sistemas RAG con MongoDB Vector Search y agentes con modelos de OpenAI y Anthropic.",
    "También lidero equipos de desarrollo en proyectos para clientes externos, con un enfoque constante en el rendimiento y la optimización de datos a gran escala.",
  ],
  highlights: [
    { value: "4 años", label: "en producción" },
    { value: "-50%", label: "tiempo de procesamiento de datos" },
    { value: "-35%", label: "tiempo de carga con paginación" },
  ],

  experience: [
    {
      role: "Semi Senior Developer",
      company: "E-dea Networks SAS",
      period: "Oct 2025 – Presente",
      summary:
        "Bogotá, híbrido. Producto interno de monitoreo con IA aplicada y liderazgo técnico de proyectos para clientes externos.",
      achievements: [
        "Construí una plataforma interna de monitoreo con backend en FastAPI e interfaz en Vue.",
        "Diseñé un asistente con IA (RAG sobre MongoDB Vector Search, con modelos de OpenAI y Anthropic a elección del usuario) que responde preguntas sobre cada nodo monitoreado y resume qué componentes son críticos, cuáles revisar y por qué. Está en uso por 2 clientes.",
        "Procesé colecciones de ~20 millones de documentos de disponibilidad, que se traducen en 1 a 1,5 millones de anomalías, y las llevé a tableros mediante índices y agregaciones, reduciendo 50% el tiempo de procesamiento.",
        "Implementé agentes de IA que envían correos y gestionan las tareas pendientes del equipo.",
        "Lidero a 3 desarrolladores y he supervisado 2 proyectos para clientes externos: reparto de tareas, decisiones de arquitectura y control de calidad.",
        "Configuré y endurecí servidores Apache en la infraestructura de los clientes con cabeceras de seguridad y directivas de protección.",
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
      period: "Ago 2022 – Jun 2025",
      summary:
        "Remoto, medio tiempo. Desarrollo fullstack de app móvil, APIs, dashboard de datos e infraestructura cloud.",
      achievements: [
        "Desarrollé la app móvil del producto en React Native, enfocada en experiencia de usuario y rendimiento.",
        "Implementé APIs en Node.js/Express con autenticación JWT y paginación, reduciendo 35% los tiempos de carga.",
        "Migré las bases de datos a MongoDB Atlas, mejorando 25% el rendimiento.",
        "Configuré instancias EC2, balanceadores de carga y DNS con Route53 en AWS.",
        "Construí un dashboard en Angular para visualizar y filtrar datos en tiempo real.",
      ],
      stack: ["React Native", "Node.js", "Express", "Angular", "AWS", "MongoDB"],
    },
  ],

  // Casos de estudio de trabajo profesional (código privado / bajo NDA).
  caseStudies: [
    {
      title: "Asistente de IA para anomalías de monitoreo",
      context: "E-dea Networks",
      problem:
        "El monitoreo genera entre 1 y 1,5 millones de anomalías, imposibles de revisar a mano para saber qué atender primero.",
      solution:
        "Diseñé un asistente RAG sobre MongoDB Vector Search, con modelos de OpenAI y Anthropic a elección del usuario, que responde preguntas sobre cada nodo; las anomalías llegan a los tableros mediante índices y agregaciones.",
      result:
        "En uso por 2 clientes: resume qué componentes son críticos, cuáles revisar y por qué.",
      stack: ["RAG", "MongoDB Vector Search", "OpenAI", "Anthropic"],
    },
    {
      title: "Plataforma interna de monitoreo",
      context: "E-dea Networks",
      problem:
        "Las colecciones de disponibilidad, de unos 20 millones de documentos, tardaban demasiado en procesarse y la información llegaba tarde a los equipos.",
      solution:
        "Construí la plataforma con backend en FastAPI e interfaz en Vue, y optimicé el procesamiento de esos datos en MongoDB.",
      result: "Tiempo de procesamiento de datos reducido en un 50%.",
      stack: ["FastAPI", "Vue", "MongoDB"],
    },
    {
      title: "App móvil y APIs de producto",
      context: "Bicycle Capital",
      problem:
        "El producto necesitaba una app móvil fluida y APIs seguras que escalaran con más usuarios y más datos.",
      solution:
        "Desarrollé la app en React Native y las APIs en Node.js/Express con autenticación JWT y paginación en los endpoints más pesados.",
      result: "Tiempos de carga reducidos en un 35%.",
      stack: ["React Native", "Node.js", "Express", "JWT"],
    },
    {
      title: "Migración de datos e infraestructura AWS",
      context: "Bicycle Capital",
      problem:
        "La base de datos y la infraestructura se habían quedado cortas para la carga del producto.",
      solution:
        "Migré las bases de datos a MongoDB Atlas y configuré EC2, balanceadores de carga y DNS con Route53.",
      result: "Rendimiento de base de datos mejorado en un 25%.",
      stack: ["AWS EC2", "Route53", "MongoDB Atlas"],
    },
    {
      title: "Hardening de servidores en clientes",
      context: "E-dea Networks",
      problem:
        "Aplicaciones de clientes en producción expuestas por configuraciones de servidor por defecto.",
      solution:
        "Configuré Apache directamente en la infraestructura de cada cliente y apliqué cabeceras de seguridad y directivas de protección.",
      result: "Aplicaciones en producción blindadas frente a vulnerabilidades comunes.",
      stack: ["Apache", "Cabeceras HTTP", "Seguridad web"],
    },
  ],

  // Proyectos personales con código abierto.
  sideProjects: [
    {
      title: "Blog API",
      description:
        "API REST para publicaciones, usuarios y comentarios con autenticación, validación, Swagger y despliegue en GCP.",
      stack: ["NestJS", "MongoDB", "Jest", "GCP"],
      github: "https://github.com/7Steng7/stengsBlogAPI",
    },
    {
      title: "Auth API con Refresh Token",
      description:
        "Gestión de usuarios con login seguro, refresh tokens, recuperación de contraseña por correo y pruebas con Jest.",
      stack: ["NestJS", "JWT", "Docker", "Nodemailer"],
      github: "https://github.com/7Steng7/Nestjs-token-refresh",
    },
    {
      title: "Proyectos y Tareas",
      description:
        "Gestor de proyectos en Angular con rutas protegidas, lazy loading, formularios reactivos y consumo de APIs REST.",
      stack: ["Angular", "Angular Material", "TypeScript"],
      github: "https://github.com/7Steng7/ProjectsAndTasks",
      demo: "https://projects-and-tasks-rho.vercel.app",
    },
    {
      title: "API Movies",
      description:
        "API REST de películas y usuarios con filtrado, paginación y modelo relacional documentado en Postman.",
      stack: ["Node.js", "Express", "Sequelize", "MariaDB"],
      github: "https://github.com/7Steng7/Express-Movies",
    },
  ],

  stack: [
    {
      title: "Frontend y móvil",
      skills: ["TypeScript", "React", "Next.js", "Vue", "Angular", "React Native", "Tailwind CSS"],
    },
    { title: "Datos", skills: ["MongoDB", "MySQL", "Firebase"] },
    {
      title: "Backend",
      skills: ["Node.js", "NestJS", "Express", "FastAPI", "Python", "JWT"],
    },
    { title: "Calidad", skills: ["Jest", "pytest", "TDD", "Postman"] },
    {
      title: "IA",
      skills: ["RAG", "Agentes", "MongoDB Vector Search", "OpenAI", "Anthropic"],
    },
    {
      title: "Cloud y DevOps",
      skills: ["AWS", "GCP", "Docker", "Apache", "Git"],
    },
  ],

  ui: {
    skipLink: "Saltar al contenido",
    navLabel: "Principal",
    nav: {
      about: "Sobre mí",
      experience: "Experiencia",
      projects: "Proyectos",
      stack: "Stack",
      contact: "Contacto",
    },
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    downloadCv: "Descargar CV",
    switchLang: { short: "EN", label: "Read in English" },
    hero: { greeting: "¡Ahoy! Soy", viewProjects: "Ver proyectos", contact: "Contáctame" },
    cannon: {
      label: "Disparar el cañón del barco",
      hint: "¿Qué pasará si haces clic?",
      found: "¡No es un bug, es un easter egg! ☠️",
    },
    about: {
      eyebrow: "El capitán",
      title: "Sobre mí",
      portraitAlt: "Retrato de Sebastian Moreno con traje de pirata",
    },
    experience: {
      eyebrow: "Bitácora del capitán",
      title: "Experiencia",
      description: "Dónde he trabajado y qué resultados he conseguido.",
    },
    projects: {
      eyebrow: "Tesoros encontrados",
      title: "Proyectos destacados",
      description:
        "Casos reales de mi trabajo profesional. El código es privado, pero el problema, la solución y el resultado sí se pueden contar.",
      challenge: "Reto",
      solution: "Solución",
      personal: "Proyectos personales",
      personalDescription: "Código abierto en GitHub.",
      codeLink: "Código",
      demoLink: "Demo",
      code: "Código en GitHub de",
      demo: "Demo de",
      carousel: {
        label: "Casos de estudio",
        prev: "Caso anterior",
        next: "Caso siguiente",
        position: "Caso {n} de {total}",
      },
    },
    stack: {
      eyebrow: "Arsenal",
      title: "Stack técnico",
      description:
        "Las herramientas con las que construyo, despliego y mantengo software en producción.",
    },
    contact: {
      eyebrow: "¡Hablemos a bordo!",
      title: "¿Tienes un proyecto o una vacante?",
      description:
        "Estoy abierto a nuevas oportunidades como desarrollador fullstack. Escríbeme y te respondo lo antes posible.",
      cvPdf: "CV (PDF)",
    },
    technologies: "Tecnologías",
    footer: "Hecho con Next.js, Tailwind CSS y algo de ron ☠️",
  },
};
