// Fuente única de contenido del portafolio.
// Para actualizar experiencia, proyectos o stack, edita solo este archivo.

export const SITE_URL = "https://www.stengdeveloper.online";

export const profile = {
  name: "Sebastián Moreno",
  alias: "Steng",
  role: "Desarrollador Fullstack",
  location: "Bogotá, Colombia",
  email: "stengdeveloper@gmail.com",
  cv: "/assets/CVSebastianMoreno.pdf",
  github: "https://github.com/7Steng7",
  linkedin: "https://www.linkedin.com/in/7steng7/",
  tagline:
    "Construyo aplicaciones web y móviles de punta a punta, desde APIs en FastAPI y NestJS hasta interfaces en React y Vue, y lidero equipos para llevarlas a producción.",
  about: [
    "Desde 2022 desarrollo y despliego software en producción: apps móviles en React Native, dashboards en tiempo real, APIs con autenticación JWT e infraestructura en AWS.",
    "Hoy combino el código con el liderazgo técnico: coordino personas a cargo, guío decisiones de arquitectura y aseguro la calidad de las entregas para clientes externos. Me obsesiona el rendimiento y que cada ajuste se note en el producto.",
  ],
  highlights: [
    { value: "2022", label: "programando en producción" },
    { value: "-50%", label: "tiempo de procesamiento de datos" },
    { value: "-35%", label: "tiempo de carga con paginación" },
  ],
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  summary: string;
  achievements: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: "Desarrollador Semi Senior",
    company: "E-dea Networks SAS",
    period: "2025 – Actualidad",
    summary:
      "Desarrollo de producto interno y liderazgo técnico de proyectos para clientes externos.",
    achievements: [
      "Construí una aplicación de monitoreo con backend de alto rendimiento en FastAPI e interfaz dinámica en Vue.",
      "Reduje en un 50% el tiempo de procesamiento de datos en servicios internos optimizando consultas y modelos en MongoDB.",
      "Lideré y supervisé desarrollos para clientes, coordinando personas a cargo y guiando decisiones de arquitectura.",
      "Configuré servidores Apache en la infraestructura de los clientes y endurecí cabeceras de seguridad para mitigar vulnerabilidades en producción.",
    ],
    stack: ["FastAPI", "Python", "Vue", "MongoDB", "Apache"],
  },
  {
    role: "Desarrollador Fullstack",
    company: "Bicycle Capital",
    period: "2022 – 2025",
    summary:
      "Desarrollo fullstack de app móvil, APIs, dashboard de datos e infraestructura cloud.",
    achievements: [
      "Desarrollé una aplicación móvil en React Native enfocada en experiencia de usuario y rendimiento.",
      "Implementé APIs en Node.js y Express con autenticación JWT y paginación, reduciendo tiempos de carga en un 35%.",
      "Migré las bases de datos a MongoDB Atlas, mejorando el rendimiento en un 25%.",
      "Configuré instancias EC2, balanceadores de carga y DNS con Route53 en AWS.",
      "Diseñé un dashboard interactivo en AngularJS para visualizar y filtrar datos en tiempo real.",
    ],
    stack: ["React Native", "Node.js", "Express", "AngularJS", "AWS", "MongoDB"],
  },
];

export type CaseStudy = {
  title: string;
  context: string;
  problem: string;
  solution: string;
  result: string;
  stack: string[];
};

// Casos de estudio de trabajo profesional (código privado / bajo NDA).
export const caseStudies: CaseStudy[] = [
  {
    title: "Plataforma interna de monitoreo",
    context: "E-dea Networks",
    problem:
      "Los servicios internos tardaban demasiado en procesar los datos de monitoreo y la información llegaba tarde a los equipos.",
    solution:
      "Diseñé un backend en FastAPI con consultas y modelos optimizados en MongoDB, y una interfaz en Vue para consultar el estado en tiempo real.",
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
];

export type SideProject = {
  title: string;
  description: string;
  stack: string[];
  github: string;
  demo?: string;
};

// Proyectos personales con código abierto.
export const sideProjects: SideProject[] = [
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
];

export type SkillGroup = { title: string; skills: string[] };

export const stack: SkillGroup[] = [
  {
    title: "Frontend",
    skills: ["TypeScript", "React", "Next.js", "Vue", "Angular", "Tailwind CSS"],
  },
  { title: "Mobile", skills: ["React Native"] },
  {
    title: "Backend",
    skills: ["Node.js", "NestJS", "Express", "FastAPI", "Python", "JWT"],
  },
  { title: "Datos", skills: ["MongoDB", "MySQL", "MariaDB", "Firebase"] },
  {
    title: "Cloud y DevOps",
    skills: ["AWS", "GCP", "Docker", "Apache", "Git"],
  },
  { title: "Calidad", skills: ["Jest", "TDD", "Postman"] },
];
