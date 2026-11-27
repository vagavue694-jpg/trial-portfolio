import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type Language = 'en' | 'es';

interface ServiceTranslation {
  id: string;
  title: string;
  description: string;
  benefit: string;
  details: string[];
}

interface WorkTranslation {
  id: string;
  title: string;
  category: string;
  description: string;
}

interface StepTranslation {
  id: string;
  title: string;
  description: string;
}

interface FaqTranslation {
  id: string;
  question: string;
  answer: string;
}

export interface TranslationContent {
  nav: {
    about: string;
    services: string;
    tools: string;
    portfolio: string;
    process: string;
    bookCall: string;
    switchLanguageLabel: string;
    backToTop: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    subtitle: string;
    exploreServices: string;
    letsTalk: string;
    imageAlt: string;
  };
  about: {
    label: string;
    heading: string;
    intro: string;
    pillars: { title: string; description: string }[];
    closing: string;
    socialProof: string;
    bookCall: string;
    softCtaNote: string;
    imageAlt: string;
  };
  services: {
    heading: string;
    subtitle: string;
    learnMore: string;
    showLess: string;
    keyBenefit: string;
    primaryTasks: string;
    items: ServiceTranslation[];
  };
  tools: {
    label: string;
    heading: string;
  };
  portfolio: {
    heading: string;
    subtitle: string;
    seeMore: string;
    seeMyWorks: string;
    seeMySample: string;
    viewShowcase: string;
    items: WorkTranslation[];
  };
  cta: {
    heading: string;
    subtitle: string;
    button: string;
  };
  process: {
    label: string;
    heading: string;
    subtitle: string;
    steps: StepTranslation[];
  };
  faq: {
    label: string;
    heading: string;
    subtitle: string;
    cta: string;
    items: FaqTranslation[];
  };
  contact: {
    headingLine1: string;
    headingLine2: string;
    subtitle: string;
    emailLabel: string;
    linkedinLabel: string;
    linkedinAction: string;
    teamsLabel: string;
    formTitle: string;
  };
  footer: {
    tagline: string;
    rights: string;
    location: string;
  };
}

const translations: Record<Language, TranslationContent> = {
  en: {
    nav: {
      about: 'About',
      services: 'Services',
      tools: 'Tools',
      portfolio: 'Sample Works',
      process: 'Process',
      bookCall: 'Book a discovery call',
      switchLanguageLabel: 'Switch language',
      backToTop: 'Back to top',
    },
    hero: {
      badge: 'AVAILABLE FOR CLIENTS • PHILIPPINES-BASED VA',
      titleLine1: 'Virtual Assistant for',
      titleHighlight: 'Drawings, Books & Social.',
      subtitle:
        "I'm Cath (Liuqing_VA)—helping founders, architects, engineers, and contractors offload CAD & shop drawings (Axis Visual PH), Xero bookkeeping, and social media management.",
      exploreServices: 'Explore Services',
      letsTalk: "Let's talk",
      imageAlt: 'Catherine Cabangunay (Liuqing_VA) — Philippines-based Virtual Assistant',
    },
    about: {
      label: 'About Me',
      heading: "Hi, I'm Catherine Cabangunay.",
      intro:
        "Founders don't need more hours in the day. They need the back-office work off their plate. Operating under Liuqing_VA, I'm a Philippines-based virtual assistant—and the drafter behind Axis Visual PH (axisvisualph)—handling three core areas for busy business owners:",
      pillars: [
        {
          title: 'Drawings that move projects forward:',
          description:
            'clear, fabrication-ready plans for architects, engineers, and contractors',
        },
        {
          title: 'Books that stay balanced:',
          description:
            'clean Xero records, invoices, reconciliations, and reports, so you always know where your money stands',
        },
        {
          title: 'Social media that grows with you:',
          description:
            "I'm building my social media content service and bring the same care I give bookkeeping and drawings: clear plans, consistent delivery, and reports you can understand",
        },
      ],
      closing:
        'You stay focused on the decisions only you can make. I keep everything else moving.',
      socialProof:
        '7 clients have already handed off this work and gotten their focus back.',
      bookCall: 'Book a free 20-minute call',
      softCtaNote:
        "Tell me which of these costs you the most time, and I'll show you how I'd take it off your plate.",
      imageAlt: 'Catherine Cabangunay (Liuqing_VA) — Virtual Assistant',
    },
    services: {
      heading: 'How I Can Help You',
      subtitle:
        'Dedicated back-office support across architectural & shop drawings, Xero bookkeeping, social media, and day-to-day operations for founders, architects, contractors, and growing teams.',
      learnMore: 'Learn More',
      showLess: 'Show Less',
      keyBenefit: 'Key Benefit 💡',
      primaryTasks: 'Primary Tasks',
      items: [
        {
          id: 'drafting',
          title: 'Architectural & Shop Drawing Services',
          description:
            'Clear, fabrication-ready plans, shop drawings, and accurate technical data encoding for architects, engineers, and contractors.',
          benefit:
            'Keeps construction and fabrication schedules moving with clean, accurate drawing packages you can hand straight to the field or shop.',
          details: [
            'Architectural floor plans, elevations, and sections 📐',
            'Fabrication-ready shop drawings and detail sheets 🏗️',
            'Redline revisions, as-built updates, and CAD cleanup ✏️',
            'Technical data encoding and drawing package coordination 📋',
          ],
        },
        {
          id: 'bookkeeping',
          title: 'Xero Bookkeeping & Financial Admin',
          description:
            'Clean, up-to-date Xero records, client invoices, bank reconciliations, and monthly reports so you always know where your money stands.',
          benefit:
            'Saves you hours of tax-time stress and gives you real-time visibility into your cash flow, receivables, and business expenses.',
          details: [
            'Xero & QuickBooks bookkeeping and transaction categorization 🧾',
            'Client invoicing and accounts receivable follow-ups 💵',
            'Bank and credit card account reconciliations 🏦',
            'Receipt management and monthly financial reports 📊',
          ],
        },
        {
          id: 'social',
          title: 'Social Media & Content Management',
          description:
            'Structured content calendars, post scheduling, branded visuals, and plain-language monthly reports across Instagram, Facebook, and LinkedIn.',
          benefit:
            'Builds a consistent, credible online presence with clear plans and reliable delivery without pulling you away from client work.',
          details: [
            'Content calendar planning and scheduling (Buffer, Meta Business) 🕒',
            'Branded graphics and short-form video reels (Canva, CapCut) 🎨',
            'Caption writing, blog posts, and newsletters ✍️',
            'Follower engagement and clear monthly analytics reports 📈',
          ],
        },
        {
          id: 'admin',
          title: 'Administrative Support',
          description:
            'Comprehensive management of day-to-day back-office tasks, from inbox organization to calendar scheduling.',
          benefit:
            'Reclaims your valuable time, limits daily distractions, and allows you to focus purely on decisions only you can make.',
          details: [
            'Email filtering and inbox zero management 📥',
            'Calendar scheduling and appointment setting 🗓️',
            'Data entry, SOP organization, and document formatting 📑',
            'Travel arrangements and expense tracking ✈️',
          ],
        },
        {
          id: 'leads',
          title: 'Lead Generation & CRM Management',
          description:
            'Building your pipeline with qualified prospects and clean CRM records so you can focus on relationships and closing deals.',
          benefit:
            'Accelerates your sales cycle by connecting you directly with targeted, verified prospects who are ready to engage.',
          details: [
            'Identifying target audiences and ideal client profiles 🎯',
            'Prospecting via LinkedIn & structured lead research 🕵️‍♂️',
            'Email address verification and outreach list prep 📧',
            'Managing CRM pipelines and contact data (HubSpot, Apollo.io) 📊',
          ],
        },
        {
          id: 'customer',
          title: 'Customer Service & Onboarding',
          description:
            'Professional and prompt handling of customer inquiries, support tickets, and smooth client onboarding.',
          benefit:
            'Enhances customer satisfaction and retention by ensuring every client feels heard, valued, and supported.',
          details: [
            'Answering customer emails and live chats ✉️',
            'Managing support tickets (Zendesk, Intercom, etc.) 🎫',
            'Processing refunds and order adjustments 🔄',
            'Onboarding new customers and clients 🤝',
          ],
        },
      ],
    },
    tools: {
      label: 'The Stack',
      heading: 'My Tools',
    },
    portfolio: {
      heading: 'My Sample Works',
      subtitle:
        "A glimpse into the impact I've made for my clients across various industries.",
      seeMore: 'See More',
      seeMyWorks: 'See My Works',
      seeMySample: 'See my sample 💻',
      viewShowcase: 'View Axis Visual PH Showcase 📐',
      items: [
        {
          id: 'engineering',
          title: 'Drafting That Builds Partnerships',
          category: 'Architectural & Shop Drawings • Axis Visual PH',
          description:
            "Clear, fabrication-ready drawings by Catherine Cabangunay under Axis Visual PH (@axisvisualph) for architects, engineers, and contractors. From architectural plans and shop drawings to accurate data encoding, every sheet is built to move your project forward.",
        },
        {
          id: 'customer-success',
          title: 'Books Balanced, Admin Handled',
          category: 'Bookkeeping & Admin Support',
          description:
            'Clean, up-to-date books in Xero, plus the admin behind them. Invoices, reconciliations, and reports handled, so you always know where your money stands.',
        },
        {
          id: 'podcast',
          title: 'Social Media Management',
          category: 'Content Administration',
          description:
            'Content calendar planning, post scheduling, and caption writing across Instagram, Facebook, and LinkedIn. Monthly performance reports keep your brand consistent and your audience engaged.',
        },
      ],
    },
    cta: {
      heading: 'Ready to scale your business without the burnout?',
      subtitle:
        "Stop drowning in administrative tasks, lead generation, and social media management. Let's partner up to win back your time and accelerate your growth.",
      button: 'Claim Your Free Discovery Call',
    },
    process: {
      label: 'How it works',
      heading: 'A Seamless Process',
      subtitle:
        'From our first chat to daily collaboration, I make it incredibly easy for you to offload tasks and reclaim your time.',
      steps: [
        {
          id: 'discovery',
          title: 'Discovery',
          description:
            "We'll hop on a quick call to discuss your current bottlenecks, goals, and determine if we're the right fit.",
        },
        {
          id: 'proposal',
          title: 'Proposal',
          description:
            "I'll craft a customized plan outlining exactly how I can support your business, including workflows and pricing.",
        },
        {
          id: 'onboarding',
          title: 'Onboarding',
          description:
            'A seamless handover process where we set up shared workspaces, access permissions, and initial SOPs.',
        },
        {
          id: 'execution',
          title: 'Execution',
          description:
            'I take over the operational heavy-lifting, providing regular updates while you focus on scaling your vision.',
        },
      ],
    },
    faq: {
      label: 'FAQ',
      heading: 'Common Questions',
      subtitle:
        'Direct answers on time zones, tools, onboarding, and how we can work together.',
      cta: 'Ask a question on a free 20-minute call',
      items: [
        {
          id: 'timezone',
          question: 'What time zones do you work with and how do you handle overlap?',
          answer:
            "I'm based in the Philippines (PHT, UTC+8) and support clients across the US, Australia, the UK, and Europe. We set dedicated overlap hours for live check-ins and handoffs, while I complete CAD drawings, Xero updates, and scheduled posts asynchronously so work moves forward overnight.",
        },
        {
          id: 'tools',
          question: 'Which tools do you use for drafting, bookkeeping, and social media?',
          answer:
            'For bookkeeping and financial admin, I work in Xero, QuickBooks, Microsoft Excel, and Google Sheets. For architectural and shop drawings under Axis Visual PH, I deliver fabrication-ready CAD drawing packages, and for social media and operations I use Buffer, Meta Business Suite, Canva, CapCut, Notion, Trello, HubSpot, and Apollo.io.',
        },
        {
          id: 'entities',
          question: 'How do Liuqing_VA, Catherine Cabangunay, and Axis Visual PH relate?',
          answer:
            'I am Catherine Cabangunay (Cath)—the virtual assistant behind Liuqing_VA for Xero bookkeeping, social media management, and back-office admin. Axis Visual PH (@axisvisualph) is my specialized architectural and shop drawing service for architects, engineers, and contractors, giving you one reliable partner for both technical drafting and business support.',
        },
        {
          id: 'onboarding',
          question: 'How fast can we get started and what does onboarding look like?',
          answer:
            'Most clients move from our free 20-minute discovery call to active support within 3 to 5 business days. After we confirm your scope, we set up shared workspace access, preferred communication channels (Microsoft Teams, Slack, or email), and clear SOPs for a smooth handover.',
        },
        {
          id: 'engagement',
          question: 'What engagement options do you offer?',
          answer:
            'I offer flexible arrangements based on your workload: ongoing monthly retainers for Xero bookkeeping, social media, and admin support; dedicated part-time hours; or project-based pricing for architectural and shop drawing packages.',
        },
      ],
    },
    contact: {
      headingLine1: 'Ready to Start?',
      headingLine2: "Let's Take Tasks Off Your Plate Today",
      subtitle:
        "Whether you need a part-time VA or a long-term partner — I'm available now and ready to dive in.",
      emailLabel: 'Email Address',
      linkedinLabel: 'My LinkedIn',
      linkedinAction: 'Connect with me 🔗',
      teamsLabel: 'Microsoft Teams',
      formTitle: 'Inquiry Form',
    },
    footer: {
      tagline: 'Virtual Assistant, Xero Bookkeeping & Architectural Drafting (Axis Visual PH).',
      rights: 'Liuqing_VA (Catherine Cabangunay). All rights reserved.',
      location: 'Philippines • Supporting Clients Worldwide',
    },
  },
  es: {
    nav: {
      about: 'Sobre mí',
      services: 'Servicios',
      tools: 'Herramientas',
      portfolio: 'Portafolio',
      process: 'Proceso',
      bookCall: 'Agendar llamada',
      switchLanguageLabel: 'Cambiar idioma',
      backToTop: 'Volver arriba',
    },
    hero: {
      badge: 'DISPONIBLE PARA CLIENTES • ASISTENTE VIRTUAL EN FILIPINAS',
      titleLine1: 'Asistencia Virtual en',
      titleHighlight: 'Planos, Xero y Redes.',
      subtitle:
        'Soy Catherine Cabangunay (Liuqing_VA): ayudo a fundadores, arquitectos, ingenieros y contratistas a delegar planos técnicos y de taller (Axis Visual PH), contabilidad en Xero y gestión de redes sociales.',
      exploreServices: 'Explorar Servicios',
      letsTalk: 'Hablemos',
      imageAlt: 'Catherine Cabangunay (Liuqing_VA) — Asistente Virtual en Filipinas',
    },
    about: {
      label: 'Sobre Mí',
      heading: 'Hola, soy Catherine Cabangunay.',
      intro:
        'Los fundadores no necesitan más horas en el día. Necesitan quitarse el trabajo operativo de encima. Operando como Liuqing_VA, soy asistente virtual desde Filipinas—y el estudio detrás de Axis Visual PH (axisvisualph)—encargándome de tres áreas clave para dueños de negocio ocupados:',
      pillars: [
        {
          title: 'Planos que impulsan tus proyectos:',
          description:
            'planos claros y listos para fabricación para arquitectos, ingenieros y contratistas',
        },
        {
          title: 'Contabilidad siempre en orden:',
          description:
            'registros limpios en Xero, facturas, conciliaciones y reportes para que siempre sepas cómo están tus finanzas',
        },
        {
          title: 'Redes sociales que crecen contigo:',
          description:
            'estoy ampliando mi servicio de contenido para redes sociales con el mismo cuidado que dedico a la contabilidad y los planos: planes claros, entregas constantes y reportes fáciles de entender',
        },
      ],
      closing:
        'Tú te concentras en las decisiones que solo tú puedes tomar. Yo me encargo de que todo lo demás siga avanzando.',
      socialProof:
        '7 clientes ya delegaron este trabajo y recuperaron su enfoque.',
      bookCall: 'Agenda una llamada gratuita de 20 minutos',
      softCtaNote:
        'Cuéntame cuál de estas tareas te quita más tiempo y te mostraré cómo puedo encargarme de ella.',
      imageAlt: 'Catherine Cabangunay (Liuqing_VA) — Asistente Virtual',
    },
    services: {
      heading: 'Cómo Puedo Ayudarte',
      subtitle:
        'Soporte operativo dedicado en planos arquitectónicos y de taller, contabilidad en Xero, redes sociales y administración diaria para fundadores, arquitectos, contratistas y equipos en crecimiento.',
      learnMore: 'Saber Más',
      showLess: 'Ver Menos',
      keyBenefit: 'Beneficio Clave 💡',
      primaryTasks: 'Tareas Principales',
      items: [
        {
          id: 'drafting',
          title: 'Planos Arquitectónicos y de Taller',
          description:
            'Planos claros y listos para fabricación, dibujos de taller y registro preciso de datos técnicos para arquitectos, ingenieros y contratistas.',
          benefit:
            'Mantiene en marcha los cronogramas de obra y fabricación con paquetes de planos precisos y listos para campo o taller.',
          details: [
            'Plantas arquitectónicas, elevaciones y cortes 📐',
            'Planos de taller y hojas de detalle listas para fabricación 🏗️',
            'Correcciones, actualización as-built y limpieza en CAD ✏️',
            'Codificación técnica de datos y coordinación de láminas 📋',
          ],
        },
        {
          id: 'bookkeeping',
          title: 'Contabilidad en Xero y Gestión Financiera',
          description:
            'Registros limpios y actualizados en Xero, facturación a clientes, conciliaciones bancarias y reportes mensuales para que siempre sepas cómo están tus finanzas.',
          benefit:
            'Te ahorra horas de estrés en temporada fiscal y te da visibilidad en tiempo real sobre tu flujo de caja, cobros y gastos.',
          details: [
            'Contabilidad en Xero y QuickBooks y clasificación de movimientos 🧾',
            'Facturación a clientes y seguimiento de pagos 💵',
            'Conciliación de cuentas bancarias y tarjetas de crédito 🏦',
            'Gestión de recibos y reportes financieros mensuales 📊',
          ],
        },
        {
          id: 'social',
          title: 'Gestión de Redes Sociales y Contenido',
          description:
            'Calendarios de contenido estructurados, programación de publicaciones, piezas visuales y reportes mensuales claros en Instagram, Facebook y LinkedIn.',
          benefit:
            'Construye una presencia digital constante y confiable con planes claros y entregas puntuales sin quitarte tiempo de tus clientes.',
          details: [
            'Planificación de calendario y programación (Buffer, Meta Business) 🕒',
            'Diseño de gráficos de marca y reels cortos (Canva, CapCut) 🎨',
            'Redacción de copys, artículos de blog y boletines ✍️',
            'Interacción con seguidores y reportes mensuales claros 📈',
          ],
        },
        {
          id: 'admin',
          title: 'Soporte Administrativo',
          description:
            'Gestión integral de tareas administrativas diarias, desde la organización de tu bandeja de entrada hasta la coordinación de tu agenda.',
          benefit:
            'Recupera tu valioso tiempo, reduce las distracciones diarias y te permite concentrarte en las decisiones que solo tú puedes tomar.',
          details: [
            'Filtrado de correos y gestión de bandeja en cero 📥',
            'Coordinación de agenda y programación de citas 🗓️',
            'Ingreso de datos, organización de manuales y formato de documentos 📑',
            'Gestión de viajes y control de gastos ✈️',
          ],
        },
        {
          id: 'leads',
          title: 'Generación de Prospectos y CRM',
          description:
            'Construcción de tu embudo comercial con prospectos calificados y registros limpios en CRM para que te enfoques en cerrar ventas.',
          benefit:
            'Acelera tu ciclo comercial conectándote directamente con prospectos verificados y listos para conversar.',
          details: [
            'Identificación de audiencias objetivo y perfiles ideales 🎯',
            'Prospección en LinkedIn e investigación estructurada 🕵️‍♂️',
            'Verificación de correos y preparación de listas de contacto 📧',
            'Gestión de CRM y bases de datos (HubSpot, Apollo.io) 📊',
          ],
        },
        {
          id: 'customer',
          title: 'Atención al Cliente e Incorporación',
          description:
            'Manejo profesional y ágil de consultas de clientes, tickets de soporte y procesos fluidos de bienvenida.',
          benefit:
            'Mejora la satisfacción y retención asegurando que cada cliente se sienta escuchado, valorado y respaldado.',
          details: [
            'Respuesta a correos de clientes y chats en vivo ✉️',
            'Gestión de tickets de soporte (Zendesk, Intercom, etc.) 🎫',
            'Procesamiento de reembolsos y ajustes de pedidos 🔄',
            'Bienvenida e incorporación de nuevos clientes 🤝',
          ],
        },
      ],
    },
    tools: {
      label: 'Mi Stack',
      heading: 'Mis Herramientas',
    },
    portfolio: {
      heading: 'Trabajos de Muestra',
      subtitle:
        'Un vistazo al impacto que he logrado para mis clientes en distintas industrias.',
      seeMore: 'Ver Más',
      seeMyWorks: 'Ver Mis Trabajos',
      seeMySample: 'Ver mi muestra 💻',
      viewShowcase: 'Ver Portafolio Axis Visual PH 📐',
      items: [
        {
          id: 'engineering',
          title: 'Planos que Impulsan Alianzas',
          category: 'Planos Arquitectónicos y de Taller • Axis Visual PH',
          description:
            'Planos claros y listos para fabricación elaborados por Catherine Cabangunay bajo Axis Visual PH (@axisvisualph) para arquitectos, ingenieros y contratistas. Desde plantas arquitectónicas y dibujos de taller hasta registro preciso de datos, cada lámina impulsa tu proyecto.',
        },
        {
          id: 'customer-success',
          title: 'Libros al Día, Administración Resuelta',
          category: 'Contabilidad y Soporte Administrativo',
          description:
            'Contabilidad clara y actualizada en Xero, además de la gestión administrativa detrás. Facturas, conciliaciones y reportes al día para que siempre sepas cómo están tus finanzas.',
        },
        {
          id: 'podcast',
          title: 'Gestión de Redes Sociales',
          category: 'Administración de Contenido',
          description:
            'Planificación de calendario de contenidos, programación de publicaciones y redacción de textos para Instagram, Facebook y LinkedIn. Reportes mensuales de rendimiento que mantienen tu marca constante y a tu audiencia conectada.',
        },
      ],
    },
    cta: {
      heading: '¿Listo para escalar tu negocio sin agotarte?',
      subtitle:
        'Deja de ahogarte en tareas administrativas, generación de prospectos y gestión de redes sociales. Trabajemos juntos para recuperar tu tiempo y acelerar tu crecimiento.',
      button: 'Reserva tu Llamada Gratuita',
    },
    process: {
      label: 'Cómo funciona',
      heading: 'Un Proceso Fluido',
      subtitle:
        'Desde nuestra primera charla hasta la colaboración diaria, hago que delegar tareas y recuperar tu tiempo sea muy sencillo.',
      steps: [
        {
          id: 'discovery',
          title: 'Descubrimiento',
          description:
            'Tendremos una breve llamada para revisar tus cuellos de botella actuales, objetivos y validar si somos el equipo ideal.',
        },
        {
          id: 'proposal',
          title: 'Propuesta',
          description:
            'Prepararé un plan personalizado detallando exactamente cómo puedo apoyar a tu negocio, incluyendo flujos de trabajo y tarifas.',
        },
        {
          id: 'onboarding',
          title: 'Integración',
          description:
            'Una transición fluida donde configuramos espacios de trabajo compartidos, permisos de acceso y manuales iniciales.',
        },
        {
          id: 'execution',
          title: 'Ejecución',
          description:
            'Me encargo de la carga operativa pesada, enviándote reportes periódicos mientras tú te enfocas en escalar tu visión.',
        },
      ],
    },
    faq: {
      label: 'Preguntas Frecuentes',
      heading: 'Dudas Comunes',
      subtitle:
        'Respuestas directas sobre zonas horarias, herramientas, integración y modalidades de trabajo.',
      cta: 'Resuelve tus dudas en una llamada gratuita de 20 minutos',
      items: [
        {
          id: 'timezone',
          question: '¿Con qué zonas horarias trabajas y cómo manejas la coincidencia?',
          answer:
            'Trabajo desde Filipinas (PHT, UTC+8) apoyando a clientes en EE. UU., Australia, Reino Unido y Europa. Acordamos horas de coincidencia para reuniones y entregas en vivo, mientras avanzo de forma asíncrona con planos CAD, registros en Xero y publicaciones programadas.',
        },
        {
          id: 'tools',
          question: '¿Qué herramientas usas para planos, contabilidad y redes sociales?',
          answer:
            'Para contabilidad y gestión financiera trabajo en Xero, QuickBooks, Microsoft Excel y Google Sheets. Para planos arquitectónicos y de taller bajo Axis Visual PH entrego láminas CAD listas para fabricación, y para redes sociales y operaciones uso Buffer, Meta Business Suite, Canva, CapCut, Notion, Trello, HubSpot y Apollo.io.',
        },
        {
          id: 'entities',
          question: '¿Cómo se relacionan Liuqing_VA, Catherine Cabangunay y Axis Visual PH?',
          answer:
            'Soy Catherine Cabangunay (Cath), la asistente virtual detrás de Liuqing_VA para contabilidad en Xero, gestión de redes sociales y soporte administrativo. Axis Visual PH (@axisvisualph) es mi servicio especializado en planos arquitectónicos y de taller para arquitectos, ingenieros y contratistas.',
        },
        {
          id: 'onboarding',
          question: '¿Qué tan rápido podemos comenzar y cómo es la integración?',
          answer:
            'La mayoría de los clientes pasan de nuestra llamada gratuita de 20 minutos a soporte activo en 3 a 5 días hábiles. Tras definir el alcance, configuramos accesos compartidos, canal de comunicación (Microsoft Teams, Slack o correo) y manuales iniciales claros.',
        },
        {
          id: 'engagement',
          question: '¿Qué modalidades de contratación ofreces?',
          answer:
            'Ofrezco opciones flexibles según tus necesidades: planes mensuales continuos para contabilidad en Xero, redes sociales y administración; horas dedicadas a medio tiempo; o paquetes por proyecto para juegos de planos arquitectónicos y de taller.',
        },
      ],
    },
    contact: {
      headingLine1: '¿Listo para Comenzar?',
      headingLine2: 'Deleguemos Tus Tareas Pendientes Hoy',
      subtitle:
        'Ya sea que necesites una asistente virtual a medio tiempo o una socia a largo plazo, estoy disponible ahora y lista para comenzar.',
      emailLabel: 'Correo Electrónico',
      linkedinLabel: 'Mi LinkedIn 🔗',
      linkedinAction: 'Conecta conmigo 🔗',
      teamsLabel: 'Microsoft Teams',
      formTitle: 'Formulario de Consulta',
    },
    footer: {
      tagline: 'Asistencia Virtual, Contabilidad en Xero y Dibujo Arquitectónico (Axis Visual PH).',
      rights: 'Liuqing_VA (Catherine Cabangunay). Todos los derechos reservados.',
      location: 'Filipinas • Soporte Remoto Global',
    },
  },
};

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationContent;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'liuqing-va-language';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'es') {
        return saved;
      }
    } catch {
      // Ignore storage access errors in restricted frames
    }
    return 'en';
  });

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors
    }
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === 'en' ? 'es' : 'en'));
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
