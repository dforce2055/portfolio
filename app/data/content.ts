/**
 * All the copy of the site, per locale.
 * To add a project or a job, edit this file: the components only render it.
 */

export interface Project {
  key: string
  title: string
  tag: string
  description: string
  stack: string[]
  link?: string
  /** Screenshot (cover). */
  image?: string
  /** Logo shown on a neutral tile when there is no screenshot. */
  logo?: string
  /** Icon shown on a gradient tile when there is neither. */
  icon?: string
}

export interface Job {
  role: string
  org: string
  period: string
  text: string
}

export const links = {
  email: 'dperez2055@gmail.com',
  linkedin: 'https://www.linkedin.com/in/diego-perez-2055-arg/',
  github: 'https://github.com/dforce2055',
  agency: 'https://www.nexusdigital.ar/en',
}

const skills = [
  { name: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'SQL'] },
  { name: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'Directus', 'REST', 'GraphQL', 'Webhooks', 'Queues', 'Redis', 'Keycloak'] },
  { name: 'Frontend', items: ['Vue 3', 'Nuxt 4', 'React', 'Next.js', 'TailwindCSS', 'PWA', 'Ionic'] },
  { name: 'Data', items: ['PostgreSQL', 'Prisma', 'Firebase'] },
  { name: 'Cloud & Ops', items: ['DigitalOcean', 'Docker', 'Nginx', 'Cloudflare', 'Grafana', 'Loki', 'Prometheus', 'Sentry'] },
  { name: 'AI', items: ['LLM integration', 'Agents', 'Structured extraction', 'Claude Code', 'GitHub Copilot', 'MCP'] },
]

const propiaStack = ['Nuxt', 'Directus', 'Node.js', 'PostgreSQL', 'Redis', 'DigitalOcean']

const featuredImages = [
  { img: '/images/projects/propia-portal.jpg', link: 'https://www.propia.com.ar', name: 'Propia Portal' },
  { img: '/images/projects/propia-red.jpg', link: 'https://red.propia.com.ar', name: 'Propia Red' },
]

export const content = {
  en: {
    seo: {
      title: 'Diego Pérez · Senior Full Stack Engineer',
      description: 'Senior full stack engineer. I build SaaS products end to end with Node.js, TypeScript and Vue/Nuxt, from the first client call to production.',
    },
    nav: { projects: 'Projects', experience: 'Experience', skills: 'Skills', contact: 'Contact' },
    hero: {
      badge: 'Senior Full Stack Engineer · Remote from Argentina',
      lead: 'I build SaaS products end to end,',
      highlight: 'from the first client call to production.',
      p: 'Node.js, TypeScript and Vue/Nuxt on PostgreSQL. 8+ years building web products, 3+ of them contracting for US companies. I model the domain, design the architecture, write the code and run it.',
      cta: 'See projects',
      ctaSecondary: 'Get in touch',
      codeComment: '// requirements → architecture → production',
    },
    stats: [
      { value: '8+', label: 'years building web products' },
      { value: '300k+', label: 'property listings served' },
      { value: '2,000+', label: 'real estate agencies' },
      { value: '3,500+', label: 'registered job seekers' },
    ],
    projects: {
      tag: 'Selected work',
      title: 'Products running in production',
      subtitle: 'Platforms I designed, built and operate, used by real organizations.',
      caseLabel: 'Case study',
      blocks: { challenge: 'Challenge', solution: 'Solution', result: 'Result' },
      more: 'More projects',
      featured: {
        title: 'Propia · Portal and broker network',
        description: 'Regional property search portal and member platform for COCIR, the Rosario real estate brokers\' association.',
        stack: propiaStack,
        images: featuredImages,
        challenge: 'Give the brokers\' association its own portal and member network, fed by the 10 different CRMs its agencies already use.',
        solution: 'A public portal plus a member platform with federated login and roles. I moved the 10 CRM integrations from scheduled feed pulls to webhooks, with rate limiting.',
        result: '300,000+ listings, 2,000+ agencies and 10,000+ users on one stack, with centralized observability.',
      },
      items: [
        {
          key: 'madariaga',
          title: 'Empleos Madariaga',
          tag: 'Government · Job board',
          description: 'Official employment portal of the Municipality of General Madariaga. Job seekers, companies and the municipal employment office on one platform, with a CV builder and automatic profile creation from a photo or PDF CV. 3,500+ registered candidates.',
          stack: ['Nuxt', 'Directus', 'PostgreSQL'],
          link: 'https://empleos.madariaga.gob.ar/',
          image: '/images/projects/empleos-madariaga.jpg',
        },
        {
          key: 'easybuy',
          title: 'EasyBuy',
          tag: 'Procurement · AI',
          description: 'Procurement platform by Shinko IT, from purchase request to three-way invoice matching. Live reverse auctions, a passwordless supplier portal in three languages, and AI that reads invoices and flags outlier offers. I own its design and architecture and lead its 3 developers.',
          stack: ['Reverse auctions', 'Supplier portal', 'AI'],
          link: 'https://easybuy-presentacion.pages.dev/',
          image: '/images/projects/easybuy.jpg',
        },
        {
          key: 'portaly',
          title: 'Portaly · Muchas Propiedades',
          tag: 'Multitenant SaaS',
          description: 'Multitenant SaaS for launching branded real estate portals. In production at Muchas Propiedades, serving San Nicolás de los Arroyos and Ramallo with map search and agency accounts.',
          stack: ['Nuxt', 'Directus', 'PostgreSQL'],
          link: 'https://muchaspropiedades.com.ar/',
          image: '/images/projects/portaly.jpg',
        },
        {
          key: 'dai',
          title: 'DAI',
          tag: 'Open source',
          description: 'Open source tool for AI-assisted, spec-driven development in teams, built on OpenSpec.',
          stack: ['OpenSpec', 'AI tooling'],
          link: 'https://dforce2055.github.io/dai/',
          image: '/images/projects/dai.jpg',
        },
        {
          key: 'fansview',
          title: 'FansView',
          tag: 'Contract · Nybble Group',
          description: 'Video platform for post-game athlete interviews. I built the NestJS and Firebase backend and the Vue 3 admin app.',
          stack: ['NestJS', 'Firebase', 'Vue 3'],
          image: '/images/projects/fans-view.jpg',
        },
        {
          key: 'paven',
          title: 'Paven',
          tag: 'Contract · AccelOne',
          description: 'Investment and retirement simulator shipped on Android, iOS and web. I built the web app and integrated the Java backend, Firebase Auth and deep linking.',
          stack: ['Vue 3', 'TypeScript', 'Firebase'],
          icon: 'i-lucide-chart-line',
        },
      ] as Project[],
    },
    experience: {
      tag: 'Experience',
      title: 'Where I have worked',
      items: [
        { role: 'Founder and Lead Engineer', org: 'Nexus Digital', period: 'Nov 2024 – Present', text: 'My software studio. Custom platforms and AI-integrated SaaS products: Propia, Portaly, Jobs and Nexo Lectivo. I own architecture, delivery and production.' },
        { role: 'Software Factory Lead', org: 'Shinko IT', period: 'Mar 2026 – Present', text: 'Consultant leading the software factory and its 3 developers. Designed, architected and built EasyBuy.' },
        { role: 'Senior Front End Developer', org: 'SOOFT Technology', period: 'May 2025 – Present', text: 'Front end of the policy and insurance applications for corporate clients of Sancor Seguros. Vue.js on a .NET BFF.' },
        { role: 'Senior Web Application Developer', org: 'AccelOne', period: 'Jun 2023 – Jan 2025', text: 'Web app for Paven, an investment and retirement simulator on Android, iOS and web. US clients.' },
        { role: 'Senior Web Application Developer', org: 'Nybble Group', period: 'Jan 2022 – Jun 2023', text: 'NestJS and Firebase backend plus the Vue 3 admin app for FansView. US clients.' },
        { role: 'Front End Team Leader', org: 'Xirect Software Solutions', period: 'Aug 2021 – Jan 2022', text: 'Led 7 engineers migrating every front end application from ASP to Nuxt, with an in-house component library.' },
        { role: 'R&D Software Developer', org: 'Telefónica de Pinamar (TELPIN)', period: 'Sep 2019 – Aug 2022', text: 'IoT devices on a LoRa network, WhatsApp and Telegram bots, serverless apps on Firebase and hybrid mobile apps.' },
      ] as Job[],
    },
    skills: { tag: 'Stack', title: 'What I work with', groups: skills },
    contact: {
      tag: 'Contact',
      title: 'Let\'s talk',
      p: 'If you need someone who can scope the problem with stakeholders, build it and leave it running in production, write to me.',
      email: 'Send me an email',
      agency: 'My studio: Nexus Digital',
    },
    footer: 'Built with Nuxt 4 and Nuxt UI.',
  },

  es: {
    seo: {
      title: 'Diego Pérez · Senior Full Stack Engineer',
      description: 'Ingeniero full stack senior. Construyo productos SaaS de punta a punta con Node.js, TypeScript y Vue/Nuxt, desde la primera reunión con el cliente hasta producción.',
    },
    nav: { projects: 'Proyectos', experience: 'Experiencia', skills: 'Stack', contact: 'Contacto' },
    hero: {
      badge: 'Senior Full Stack Engineer · Remoto desde Argentina',
      lead: 'Construyo productos SaaS de punta a punta,',
      highlight: 'desde la primera reunión hasta producción.',
      p: 'Node.js, TypeScript y Vue/Nuxt sobre PostgreSQL. Más de 8 años construyendo productos web, más de 3 como contractor para empresas de Estados Unidos. Modelo el dominio, diseño la arquitectura, escribo el código y lo opero.',
      cta: 'Ver proyectos',
      ctaSecondary: 'Contactame',
      codeComment: '// requerimientos → arquitectura → producción',
    },
    stats: [
      { value: '8+', label: 'años construyendo productos web' },
      { value: '300k+', label: 'propiedades publicadas' },
      { value: '2.000+', label: 'inmobiliarias' },
      { value: '3.500+', label: 'postulantes registrados' },
    ],
    projects: {
      tag: 'Trabajos seleccionados',
      title: 'Productos funcionando en producción',
      subtitle: 'Plataformas que diseñé, construí y opero, usadas por organizaciones reales.',
      caseLabel: 'Caso de estudio',
      blocks: { challenge: 'Desafío', solution: 'Solución', result: 'Resultado' },
      more: 'Más proyectos',
      featured: {
        title: 'Propia · Portal y red de corredores',
        description: 'Portal regional de búsqueda de propiedades y plataforma para miembros de COCIR, el Colegio de Corredores Inmobiliarios de Rosario.',
        stack: propiaStack,
        images: featuredImages,
        challenge: 'Darle al Colegio su propio portal y su red de miembros, alimentados por los 10 CRMs distintos que ya usan sus inmobiliarias.',
        solution: 'Un portal público más una plataforma para miembros con login federado y roles. Migré las 10 integraciones de CRM de feeds programados a webhooks, con rate limiting.',
        result: 'Más de 300.000 propiedades, 2.000 inmobiliarias y 10.000 usuarios sobre un mismo stack, con observabilidad centralizada.',
      },
      items: [
        {
          key: 'madariaga',
          title: 'Empleos Madariaga',
          tag: 'Gobierno · Portal de empleo',
          description: 'Portal oficial de empleo de la Municipalidad de General Madariaga. Postulantes, empresas y la Oficina de Empleo en una sola plataforma, con armado de CV y creación automática del perfil a partir de una foto o un PDF. Más de 3.500 postulantes registrados.',
          stack: ['Nuxt', 'Directus', 'PostgreSQL'],
          link: 'https://empleos.madariaga.gob.ar/',
          image: '/images/projects/empleos-madariaga.jpg',
        },
        {
          key: 'easybuy',
          title: 'EasyBuy',
          tag: 'Compras · IA',
          description: 'Plataforma de compras de Shinko IT, del pedido a la factura controlada. Subastas inversas en vivo, portal de proveedores sin contraseña en tres idiomas e IA que lee facturas y avisa de ofertas fuera de rango. El diseño y la arquitectura son míos, y lidero a sus 3 desarrolladores.',
          stack: ['Subastas inversas', 'Portal de proveedores', 'IA'],
          link: 'https://easybuy-presentacion.pages.dev/',
          image: '/images/projects/easybuy.jpg',
        },
        {
          key: 'portaly',
          title: 'Portaly · Muchas Propiedades',
          tag: 'SaaS multitenant',
          description: 'SaaS multitenant para lanzar portales inmobiliarios con marca propia. En producción en Muchas Propiedades, para San Nicolás de los Arroyos y Ramallo, con búsqueda en mapa y cuentas para inmobiliarias.',
          stack: ['Nuxt', 'Directus', 'PostgreSQL'],
          link: 'https://muchaspropiedades.com.ar/',
          image: '/images/projects/portaly.jpg',
        },
        {
          key: 'dai',
          title: 'DAI',
          tag: 'Open source',
          description: 'Herramienta open source para desarrollo asistido por IA y guiado por especificaciones en equipos, construida sobre OpenSpec.',
          stack: ['OpenSpec', 'Herramientas de IA'],
          link: 'https://dforce2055.github.io/dai/',
          image: '/images/projects/dai.jpg',
        },
        {
          key: 'fansview',
          title: 'FansView',
          tag: 'Contractor · Nybble Group',
          description: 'Plataforma de video con entrevistas a atletas después de los partidos. Hice el backend en NestJS y Firebase y la app de administración en Vue 3.',
          stack: ['NestJS', 'Firebase', 'Vue 3'],
          image: '/images/projects/fans-view.jpg',
        },
        {
          key: 'paven',
          title: 'Paven',
          tag: 'Contractor · AccelOne',
          description: 'Simulador de inversiones y retiro para Android, iOS y web. Hice la aplicación web e integré el backend en Java, Firebase Auth y deep linking.',
          stack: ['Vue 3', 'TypeScript', 'Firebase'],
          icon: 'i-lucide-chart-line',
        },
      ] as Project[],
    },
    experience: {
      tag: 'Experiencia',
      title: 'Dónde trabajé',
      items: [
        { role: 'Founder y Lead Engineer', org: 'Nexus Digital', period: 'Nov 2024 – Actualidad', text: 'Mi estudio de software. Plataformas a medida y productos SaaS con IA: Propia, Portaly, Jobs y Nexo Lectivo. Me ocupo de la arquitectura, la entrega y la operación.' },
        { role: 'Software Factory Lead', org: 'Shinko IT', period: 'Mar 2026 – Actualidad', text: 'Consultor a cargo de la software factory y sus 3 desarrolladores. Diseñé, definí la arquitectura y construí EasyBuy.' },
        { role: 'Senior Front End Developer', org: 'SOOFT Technology', period: 'May 2025 – Actualidad', text: 'Front end de las aplicaciones de pólizas y seguros para empresas y grandes clientes de Sancor Seguros. Vue.js sobre un BFF en .NET.' },
        { role: 'Senior Web Application Developer', org: 'AccelOne', period: 'Jun 2023 – Ene 2025', text: 'Aplicación web de Paven, un simulador de inversiones y retiro para Android, iOS y web. Clientes de Estados Unidos.' },
        { role: 'Senior Web Application Developer', org: 'Nybble Group', period: 'Ene 2022 – Jun 2023', text: 'Backend en NestJS y Firebase y app de administración en Vue 3 para FansView. Clientes de Estados Unidos.' },
        { role: 'Front End Team Leader', org: 'Xirect Software Solutions', period: 'Ago 2021 – Ene 2022', text: 'Lideré a 7 ingenieros en la migración de todas las aplicaciones front end de ASP a Nuxt, con una librería de componentes propia.' },
        { role: 'R&D Software Developer', org: 'Telefónica de Pinamar (TELPIN)', period: 'Sep 2019 – Ago 2022', text: 'Dispositivos IoT sobre una red LoRa, bots de WhatsApp y Telegram, aplicaciones serverless en Firebase y apps móviles híbridas.' },
      ] as Job[],
    },
    skills: {
      tag: 'Stack',
      title: 'Con qué trabajo',
      groups: skills.map(g => ({
        ...g,
        name: ({ Languages: 'Lenguajes', Data: 'Datos', 'Cloud & Ops': 'Cloud y operaciones', AI: 'IA' } as Record<string, string>)[g.name] ?? g.name,
        items: g.items.map(i => ({ 'LLM integration': 'Integración de LLMs', Agents: 'Agentes', 'Structured extraction': 'Extracción estructurada', Queues: 'Colas' } as Record<string, string>)[i] ?? i),
      })),
    },
    contact: {
      tag: 'Contacto',
      title: 'Hablemos',
      p: 'Si necesitás a alguien que pueda definir el problema con los stakeholders, construirlo y dejarlo funcionando en producción, escribime.',
      email: 'Escribime por mail',
      agency: 'Mi estudio: Nexus Digital',
    },
    footer: 'Hecho con Nuxt 4 y Nuxt UI.',
  },
}
