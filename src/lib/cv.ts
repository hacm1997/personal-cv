export const profile = {
  name: "Heiner Acosta Silgado",
  shortName: "Heiner Acosta",
  role: "Desarrollador Full Stack",
  location: "Cartagena de Indias, Colombia",
  email: "hacm1997@gmail.com",
  altEmail: "heiacosil@outlook.es",
  phone: "+57 315 880 5685",
  phoneHref: "tel:+573158805685",
  linkedin: "https://www.linkedin.com/in/heineracostasilgado",
  github: "https://github.com/hacm1997",
  whatsapp: "https://wa.link/i1cdet",
  years: "7+",
};

export const roles = [
  "Full Stack Developer",
  "Next.js · React · TypeScript",
  "Shopify · BigCommerce",
  "Node · NestJS · APIs",
  "E-commerce y producto digital",
];

export const about = {
  headline: "Construyo productos web de punta a punta.",
  paragraphs: [
    "Soy desarrollador Full Stack con más de 7 años de experiencia. Trabajo con Next.js, React, TypeScript, Node, NestJS, Python/Django y PHP/Laravel, y diseño APIs, e-commerce y plataformas que se mantienen en producción.",
    "Hoy desarrollo en Somos Gente Digital: sitios, tiendas y aplicaciones para clientes en Colombia, Chile y el ecosistema educativo. En el trabajo actual evoluciono e-commerce en Shopify y BigCommerce, con catálogo, checkout, pagos e integraciones. Antes construí producto en IncubApp (Concert Plaza), plataformas y servicios en KRU 360, y proyectos para la Cámara de Comercio de Cartagena y la Gobernación de Bolívar.",
    "Me interesa el detalle de la experiencia, el rendimiento y dejar sistemas claros: desde el frontend hasta la integración de pagos, CMS y datos.",
  ],
  stats: [
    { value: "7+", label: "años de experiencia" },
    { value: "40+", label: "sitios y productos" },
    { value: "Full", label: "stack en producción" },
    { value: "CO", label: "remoto y Cartagena" },
  ],
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Somos Gente Digital",
    role: "Desarrollador",
    period: "Sep 2025 — Actualidad",
    location: "Colombia · Remoto",
    summary:
      "Desarrollo y soporte de productos digitales para marcas y operaciones reales. En el día a día trabajo e-commerce en Shopify y BigCommerce, además de sitios con CMS, apps y plataformas en producción.",
    highlights: [
      "Evolución de tiendas Shopify y BigCommerce: catálogo, checkout, pagos, ERP y experiencia responsive.",
      "Frontend y CMS con Next.js, React y Prismic en sitios de alto tráfico operativo.",
      "App del ecosistema Pleno para escaneo y procesamiento de hojas de evaluación.",
      "Motores de IA de feedback en IMPROVE / Santillana para ítems de evaluación.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Prismic", "Shopify", "BigCommerce", "WordPress"],
  },
  {
    company: "IncubApp Venture Capital",
    role: "Semi Senior React / Next Developer",
    period: "Ago 2022 — Abr 2025",
    location: "Remoto",
    summary:
      "Diseño y desarrollo de plataformas web con React, Next.js, TypeScript y GraphQL, con foco en escalabilidad, rendimiento y experiencia de usuario.",
    highlights: [
      "Concert Plaza: plataforma de eventos, votación de artistas y ticketing.",
      "Consumo de APIs REST y GraphQL con React Query.",
      "Trabajo en Scrum con equipos de producto.",
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Node",
      "NestJS",
      "GraphQL",
      "React Query",
      "Docker",
      "Tailwind",
    ],
  },
  {
    company: "KRU 360",
    role: "Desarrollador Full Stack",
    period: "Ago 2022 — Nov 2024",
    location: "Cartagena, Colombia",
    summary:
      "Construcción de sitios, e-commerce y servicios: catálogo, campañas, blogs y cobros recurrentes, con pasarelas de pago.",
    highlights: [
      "E-commerce como Multifiltros CTG, Versus y Home Olympus, también con WooCommerce.",
      "Sistemas de agendamiento de citas y booking inmobiliario.",
      "Servicios de producto, campañas, billing, microservicios y suscripciones.",
      "Integración de Wompi, Epayco y Mercado Pago.",
    ],
    stack: ["React", "Next.js", "Node", "NestJS", "PostgreSQL", "MySQL"],
  },
  {
    company: "LinkTIC S.A.S",
    role: "Desarrollador Semi Senior",
    period: "Nov 2024 — Dic 2024",
    location: "Bogotá, Colombia",
    summary: "Participación puntual como desarrollador semi senior en un equipo de producto.",
    highlights: [
      "Entrega de funcionalidades en un ciclo corto de proyecto.",
      "Trabajo con Laravel, PHP, Scrum y principios SOLID.",
    ],
    stack: ["Laravel", "PHP", "JavaScript", "TypeScript"],
  },
  {
    company: "Fado Solutions S.A.",
    role: "Desarrollador de software",
    period: "Oct 2021 — Jun 2022",
    location: "Bogotá, Colombia",
    summary:
      "Análisis de datos y desarrollo de agentes de comunicación con el ecosistema SAS para campañas de Movistar, Davivienda y Tuya.",
    highlights: [
      "SAS Studio y SAS Intelligent Decisioning.",
      "Groovy, Spring Boot, Python y Java para integraciones.",
    ],
    stack: ["Python", "Java", "SAS", "Groovy", "Spring Boot"],
  },
  {
    company: "REDTIC",
    role: "Desarrollador web",
    period: "Jun 2019 — Sep 2021",
    location: "Cartagena, Colombia",
    summary:
      "Desarrollo web con Python, Django y JavaScript. Proyectos destacados para la Cámara de Comercio de Cartagena y la Gobernación de Bolívar.",
    highlights: [
      "Sitios institucionales y plataformas web a medida.",
      "Sistemas de agendamiento de citas online, sitios desde cero y backends.",
      "Más de un año y medio en stack Python/Django en entorno laboral.",
    ],
    stack: ["Python", "Django", "Laravel", "PHP", "JavaScript", "WordPress", "MySQL"],
  },
];

export type SkillGroup = {
  title: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Angular", "HTML", "CSS", "Tailwind"],
  },
  {
    title: "Backend",
    items: ["Node.js", "NestJS", "Python", "Django", "PHP", "Laravel", "Java", "GraphQL", "REST"],
  },
  {
    title: "Datos",
    items: ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB", "MariaDB", "OpenSearch"],
  },
  {
    title: "Plataforma",
    items: ["Shopify", "BigCommerce", "WordPress", "Prismic", "AWS S3", "Docker", "Git", "Vercel"],
  },
  {
    title: "Pagos e integraciones",
    items: ["Wompi", "Epayco", "Mercado Pago", "Webpay", "Addi"],
  },
];

export type ProjectCategory = "actual" | "producto" | "sitio";

export type Project = {
  name: string;
  category: ProjectCategory;
  blurb: string;
  stack: string[];
  href?: string;
  repo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Pleno App Alumnos",
    category: "actual",
    featured: true,
    blurb:
      "App del ecosistema de evaluación Pleno: escaneo de hojas, validaciones y resultados para estudiantes.",
    stack: ["Mobile", "React", "APIs"],
  },
  {
    name: "COPEVAL",
    category: "actual",
    featured: true,
    blurb:
      "E-commerce B2C y soporte en producción: BigCommerce, pagos, portal y endurecimiento de seguridad.",
    stack: ["BigCommerce", "Node", "GA4"],
    href: "https://www.copeval.cl/",
  },
  {
    name: "Airplan",
    category: "actual",
    featured: true,
    blurb:
      "Plataforma digital de la operadora de aeropuertos del centro-norte de Colombia, con Next.js y Prismic.",
    stack: ["Next.js", "Prismic"],
    href: "https://www.airplan.aero/",
  },
  {
    name: "WestQuímica",
    category: "actual",
    featured: true,
    blurb:
      "Soporte y evolución de un e-commerce B2B/B2C con Next.js, React, Prismic y BigCommerce.",
    stack: ["Next.js", "React", "Prismic", "BigCommerce"],
  },
  {
    name: "Mi Familia Cerca",
    category: "actual",
    featured: true,
    blurb: "Producto web en Next.js y React, con flujos de seguimiento y paneles de administración.",
    stack: ["Next.js", "React"],
  },
  {
    name: "IA IMPROVE · Santillana",
    category: "actual",
    featured: true,
    blurb:
      "Motores de IA para feedback personalizado en ítems de evaluación y resultados Saber 11.",
    stack: ["IA", "Python", "EdTech"],
  },
  {
    name: "Labeur",
    category: "actual",
    blurb: "Soporte y mejoras de experiencia en la tienda Shopify de Labeur.",
    stack: ["Shopify"],
  },
  {
    name: "Novedades Guillers",
    category: "actual",
    blurb:
      "Migración de Magento a Shopify: e-commerce híbrido B2B/B2C, SEO, ERP y pasarelas de pago.",
    stack: ["Shopify", "Wompi", "Addi"],
    href: "https://nguillers.com/",
  },
  {
    name: "Navidad Noel",
    category: "actual",
    blurb: "Experiencia digital interactiva con Next.js, React y Prismic.",
    stack: ["Next.js", "React", "Prismic"],
  },
  {
    name: "Auros · All Digital Media",
    category: "actual",
    blurb: "E-commerce Shopify B2C con catálogo, Mercado Pago, citas y páginas de tiendas físicas.",
    stack: ["Shopify", "Mercado Pago"],
  },
  {
    name: "Etniker",
    category: "actual",
    blurb: "Tienda Shopify con catálogo, checkout, pagos y automatizaciones de pedidos.",
    stack: ["Shopify"],
  },
  {
    name: "Interactuar",
    category: "actual",
    blurb: "Sitio y producto digital en producción, de diseño a despliegue.",
    stack: ["Web"],
  },
  {
    name: "Concert Plaza",
    category: "producto",
    featured: true,
    blurb:
      "Plataforma de conciertos: los fans votan artistas, reservan boletas y se proyecta la demanda por ciudad.",
    stack: ["React", "Next.js", "GraphQL"],
    href: "https://concertplaza.tv",
    repo: "https://github.com/hacm1997/concert-plaza",
  },
  {
    name: "Sayana",
    category: "producto",
    blurb: "Aplicación web en TypeScript desplegada en Vercel.",
    stack: ["TypeScript", "Next.js"],
    href: "https://sayana.vercel.app",
    repo: "https://github.com/hacm1997/sayana",
  },
  {
    name: "Billing Service",
    category: "producto",
    blurb: "Servicio para cobros recurrentes y facturación.",
    stack: ["Node", "Pagos"],
  },
  {
    name: "Product & Campaign Services",
    category: "producto",
    blurb: "Servicios de catálogo, campañas de marketing y blogs para e-commerce.",
    stack: ["NestJS", "Node"],
  },
  {
    name: "JL Wedding",
    category: "producto",
    blurb: "Experiencia web para un evento, publicada en Vercel.",
    stack: ["TypeScript", "Next.js"],
    href: "https://jl-wedding.vercel.app",
    repo: "https://github.com/hacm1997/jl-wedding",
  },
  {
    name: "Versus",
    category: "sitio",
    blurb: "E-commerce de marca.",
    stack: ["E-commerce"],
    href: "https://versusbyvalen.com/",
  },
  {
    name: "Home Olympus",
    category: "sitio",
    blurb: "Tienda en línea.",
    stack: ["E-commerce"],
    href: "https://homeolympus.com/",
  },
  {
    name: "Multifiltros CTG",
    category: "sitio",
    blurb: "Sitio y catálogo comercial.",
    stack: ["Web"],
    href: "https://multifiltrosctg.com/",
  },
  {
    name: "KRU 360",
    category: "sitio",
    blurb: "Sitio corporativo de la agencia.",
    stack: ["Web"],
    href: "https://kru360.com/",
  },
  {
    name: "ABOGA.CO",
    category: "sitio",
    blurb: "Plataforma legal en línea.",
    stack: ["Web"],
    href: "https://aboga.co/",
    repo: "https://github.com/hacm1997/aboga2",
  },
  {
    name: "Ownland",
    category: "sitio",
    blurb: "Sitio inmobiliario / producto digital.",
    stack: ["Web"],
    href: "https://ownlandco.com/",
  },
  {
    name: "Guianza Express",
    category: "sitio",
    blurb: "Plataforma de servicios.",
    stack: ["Web"],
    href: "https://new.guianzaexpress.com/",
  },
  {
    name: "Gobernación de Bolívar",
    category: "sitio",
    blurb: "Trabajo institucional en WordPress para la gobernación.",
    stack: ["WordPress"],
    href: "https://www.bolivar.gov.co/web/",
  },
  {
    name: "E-TRIPS",
    category: "sitio",
    blurb: "Sitio de turismo y reservas.",
    stack: ["Web"],
    href: "https://etripsco.com/",
  },
  {
    name: "Backoom",
    category: "sitio",
    blurb: "Sitio web de producto.",
    stack: ["TypeScript"],
    href: "https://backoom.com/",
    repo: "https://github.com/hacm1997/backoom.com",
  },
  {
    name: "Rapimasa",
    category: "sitio",
    blurb: "Sitio comercial.",
    stack: ["TypeScript"],
    href: "https://rapimasa.com/",
    repo: "https://github.com/hacm1997/rapimasa",
  },
  {
    name: "GIMDECAR",
    category: "sitio",
    blurb: "Sitio institucional educativo.",
    stack: ["Web"],
    href: "https://www.gimdecar.edu.co/",
  },
];

export const education = [
  {
    school: "Universidad Tecnológica de Bolívar",
    degree: "Ingeniería de Sistemas",
    detail: "2024 · Cartagena, Colombia",
  },
  {
    school: "Universidad Tecnológica de Bolívar",
    degree: "Tecnólogo en desarrollo de aplicaciones web",
    detail: "2018 · Web / Multimedia Management and Webmaster · Cartagena, Colombia",
  },
  {
    school: "Colegio Militar Almirante Colón",
    degree: "Bachiller académico",
    detail: "2012 · Cartagena, Colombia",
  },
];

export const courses = [
  "Programación desde cero",
  "Hacking ético",
  "Desarrollo de apps",
  "Patrones de diseño",
  "Cisco Packet Tracer",
  "Manejo de redes",
  "Seminario de comunicación digital",
];

export const languages = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "Básico" },
];

export const navItems = [
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#skills", label: "Skills" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#educacion", label: "Educación" },
  { href: "#contacto", label: "Contacto" },
];
