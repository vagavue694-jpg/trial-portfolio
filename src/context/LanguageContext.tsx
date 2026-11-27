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

export interface TranslationContent {
  nav: {
    about: string;
    services: string;
    tools: string;
    portfolio: string;
    process: string;
    bookCall: string;
    switchLanguageLabel: string;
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
    watchDemo: string;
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
    privacy: string;
    terms: string;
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
    },
    hero: {
      badge: 'AVAILABLE FOR CLIENTS - Philippine Based-VA',
      titleLine1: 'Your Business.',
      titleHighlight: 'Streamlined.',
      subtitle:
        'Streamlining operations for Small Businesses with Social Media and Admin support. I help you convert cold leads into closed deals.',
      exploreServices: 'Explore Services',
      letsTalk: "Let's talk",
      imageAlt: 'Professional workspace',
    },
    about: {
      label: 'About Me',
      heading: "Hi, I'm Catherine.",
      intro:
        "Founders don't need more hours in the day. They need the back-office work off their plate. I'm a Philippines-based virtual assistant, and I handle three areas for busy business owners:",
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
      imageAlt: 'Catherine - Virtual Assistant',
    },
    services: {
      heading: 'How I Can Help You',
      subtitle:
        'I provide comprehensive operational support tailored to the unique needs of creators, coaches, and busy professionals.',
      learnMore: 'Learn More',
      showLess: 'Show Less',
      keyBenefit: 'Key Benefit 💡',
      primaryTasks: 'Primary Tasks',
      items: [
        {
          id: 'admin',
          title: 'Administrative Support',
          description:
            'Comprehensive management of day-to-day tasks, from inbox organization to calendar scheduling.',
          benefit:
            'Reclaims your valuable time, limits daily distractions, and allows you to focus purely on high-level strategy and business growth.',
          details: [
            'Email filtering and inbox zero management 📥',
            'Calendar scheduling and appointment setting 🗓️',
            'Data entry and document formatting 📑',
            'Travel arrangements and expenses ✈️',
          ],
        },
        {
          id: 'social',
          title: 'Social Media Management',
          description:
            'End-to-end management of your social profiles, including community engagement and performance tracking.',
          benefit:
            'Builds a consistent, engaging online presence that strengthens your brand identity and drives meaningful audience growth without draining your time.',
          details: [
            'Content scheduling (e.g., Buffer, Meta Business) 🕒',
            'Profile setup and optimization 📱',
            'Engaging with followers and responding to comments 💬',
            'Tracking growth and engagement analytics 📈',
          ],
        },
        {
          id: 'customer',
          title: 'Customer Service',
          description:
            'Professional and prompt handling of customer inquiries, support tickets, and client communications.',
          benefit:
            'Enhances customer satisfaction and brand loyalty by ensuring every client feels heard, valued, and instantly supported.',
          details: [
            'Answering customer emails and live chats ✉️',
            'Managing support tickets (Zendesk, Intercom, etc.) 🎫',
            'Processing refunds and order adjustments 🔄',
            'Onboarding new customers and clients 🤝',
          ],
        },
        {
          id: 'content',
          title: 'Content Creation',
          description:
            'Designing and writing high-quality text, visual, and multimedia content tailored for your specific audience.',
          benefit:
            'Elevates your marketing efforts with professional, on-brand assets that capture attention and clearly communicate your unique value.',
          details: [
            'Writing blog posts and newsletters ✍️',
            'Designing graphics using Canva or professional tools 🎨',
            'Basic video editing for reels or shorts 🎬',
            'Designing presentations and pitch decks 📊',
          ],
        },
        {
          id: 'leads',
          title: 'Lead Generation',
          description:
            'Building your pipeline with qualified prospects so you can focus on building relationships and closing deals.',
          benefit:
            'Accelerates your sales cycle by connecting you directly with high-quality, targeted prospects who are ready to engage.',
          details: [
            'Identifying target audiences 🎯',
            'Prospecting via LinkedIn & web scraping 🕵️‍♂️',
            'Verifying email addresses 📧',
            'Managing CRM data (HubSpot, Apollo.io) 📊',
          ],
        },
        {
          id: 'bookkeeping',
          title: 'Basic Bookkeeping',
          description:
            'Keeping your business financial records accurate, organized, and up-to-date so you are always tax-ready and have clear visibility into your cash flow.',
          benefit:
            'Saves you hours of stress at tax time and gives you real-time insight into your business expenses and revenues.',
          details: [
            'Tracking daily expenses and transactions 🧾',
            'Invoicing clients and following up on payments 💵',
            'Reconciling bank and credit card accounts 🏦',
            'Managing receipts and generating monthly expense reports 📊',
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
      watchDemo: 'Watch Video Demonstration 🎥',
      items: [
        {
          id: 'engineering',
          title: 'Drafting That Builds Partnerships',
          category: 'Architectural & Shop Drawing Services',
          description:
            "Clear, fabrication-ready drawings for architects, engineers, and contractors. From architectural plans and shop drawings to accurate data encoding, every sheet is built to move your project forward. Let's talk about your next collaboration.",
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
      tagline: 'Giving you back the luxury of time.',
      rights: 'Liuqing VA Services. All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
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
    },
    hero: {
      badge: 'DISPONIBLE PARA CLIENTES - Asistente Virtual en Filipinas',
      titleLine1: 'Tu Negocio.',
      titleHighlight: 'Optimizado.',
      subtitle:
        'Optimizando las operaciones de pequeñas empresas con soporte administrativo y redes sociales. Te ayudo a convertir prospectos fríos en ventas cerradas.',
      exploreServices: 'Explorar Servicios',
      letsTalk: 'Hablemos',
      imageAlt: 'Espacio de trabajo profesional',
    },
    about: {
      label: 'Sobre Mí',
      heading: 'Hola, soy Catherine.',
      intro:
        'Los fundadores no necesitan más horas en el día. Necesitan quitarse el trabajo operativo de encima. Soy asistente virtual desde Filipinas y me encargo de tres áreas clave para dueños de negocio ocupados:',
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
      imageAlt: 'Catherine - Asistente Virtual',
    },
    services: {
      heading: 'Cómo Puedo Ayudarte',
      subtitle:
        'Brindo soporte operativo integral adaptado a las necesidades únicas de creadores, coaches y profesionales ocupados.',
      learnMore: 'Saber Más',
      showLess: 'Ver Menos',
      keyBenefit: 'Beneficio Clave 💡',
      primaryTasks: 'Tareas Principales',
      items: [
        {
          id: 'admin',
          title: 'Soporte Administrativo',
          description:
            'Gestión integral de las tareas diarias, desde la organización de tu bandeja de entrada hasta la programación de tu agenda.',
          benefit:
            'Recupera tu valioso tiempo, reduce las distracciones diarias y te permite enfocarte por completo en la estrategia y el crecimiento del negocio.',
          details: [
            'Filtrado de correos y gestión de bandeja en cero 📥',
            'Coordinación de agenda y programación de citas 🗓️',
            'Ingreso de datos y formato de documentos 📑',
            'Gestión de viajes y control de gastos ✈️',
          ],
        },
        {
          id: 'social',
          title: 'Gestión de Redes Sociales',
          description:
            'Administración completa de tus perfiles sociales, incluyendo interacción con la comunidad y seguimiento de métricas.',
          benefit:
            'Construye una presencia digital constante y atractiva que fortalece tu marca e impulsa el crecimiento de tu audiencia sin quitarte tiempo.',
          details: [
            'Programación de contenido (ej., Buffer, Meta Business) 🕒',
            'Configuración y optimización de perfiles 📱',
            'Interacción con seguidores y respuesta a comentarios 💬',
            'Seguimiento de crecimiento y analíticas de interacción 📈',
          ],
        },
        {
          id: 'customer',
          title: 'Atención al Cliente',
          description:
            'Manejo profesional y ágil de consultas de clientes, tickets de soporte y comunicaciones con usuarios.',
          benefit:
            'Mejora la satisfacción del cliente y la lealtad hacia tu marca asegurando que cada cliente se sienta escuchado, valorado y atendido al instante.',
          details: [
            'Respuesta a correos de clientes y chats en vivo ✉️',
            'Gestión de tickets de soporte (Zendesk, Intercom, etc.) 🎫',
            'Procesamiento de reembolsos y ajustes de pedidos 🔄',
            'Bienvenida e incorporación de nuevos clientes 🤝',
          ],
        },
        {
          id: 'content',
          title: 'Creación de Contenido',
          description:
            'Diseño y redacción de contenido escrito, visual y multimedia de alta calidad adaptado a tu público objetivo.',
          benefit:
            'Eleva tu marketing con piezas profesionales alineadas a tu marca que captan la atención y comunican claramente tu propuesta de valor.',
          details: [
            'Redacción de artículos de blog y boletines ✍️',
            'Diseño de gráficos en Canva o herramientas profesionales 🎨',
            'Edición básica de video para reels o shorts 🎬',
            'Diseño de presentaciones y pitch decks 📊',
          ],
        },
        {
          id: 'leads',
          title: 'Generación de Prospectos',
          description:
            'Construcción de tu embudo comercial con prospectos calificados para que te enfoques en crear relaciones y cerrar ventas.',
          benefit:
            'Acelera tu ciclo de ventas conectándote directamente con prospectos segmentados de alta calidad listos para conversar.',
          details: [
            'Identificación de audiencias objetivo 🎯',
            'Prospección en LinkedIn y búsqueda web 🕵️‍♂️',
            'Verificación de direcciones de correo electrónico 📧',
            'Gestión de datos en CRM (HubSpot, Apollo.io) 📊',
          ],
        },
        {
          id: 'bookkeeping',
          title: 'Contabilidad Básica',
          description:
            'Mantén los registros financieros de tu negocio precisos, organizados y al día para estar siempre listo para impuestos y con total claridad de tu flujo de caja.',
          benefit:
            'Te ahorra horas de estrés en temporada fiscal y te ofrece visibilidad en tiempo real de los gastos e ingresos de tu negocio.',
          details: [
            'Registro diario de gastos y transacciones 🧾',
            'Facturación a clientes y seguimiento de pagos 💵',
            'Conciliación de cuentas bancarias y tarjetas de crédito 🏦',
            'Gestión de recibos y reportes mensuales de gastos 📊',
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
      watchDemo: 'Ver Demostración en Video 🎥',
      items: [
        {
          id: 'engineering',
          title: 'Planos que Impulsan Alianzas',
          category: 'Servicios de Planos Arquitectónicos y de Taller',
          description:
            'Planos claros y listos para fabricación para arquitectos, ingenieros y contratistas. Desde planos arquitectónicos y dibujos de taller hasta registro preciso de datos, cada lámina está pensada para hacer avanzar tu proyecto. Hablemos de tu próxima colaboración.',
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
      tagline: 'Devolviéndote el lujo del tiempo.',
      rights: 'Liuqing VA Services. Todos los derechos reservados.',
      privacy: 'Política de Privacidad',
      terms: 'Términos de Servicio',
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
