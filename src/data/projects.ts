export const projectsData = [
  {
    id: "trust-alliance", 
    title: { es: "Trust Alliance", en: "Trust Alliance" },
    category: { es: "Startup LegalTech", en: "LegalTech Startup" },
    description: { 
        es: "Plataforma LegalTech con automatización e IA que da trazabilidad a cada etapa del trámite.", 
        en: "LegalTech platform with automation and AI that tracks every stage of a case." 
    },
    fullContent: {
        es: "Trust Alliance es una plataforma LegalTech que integra inteligencia artificial y flujos de trabajo automatizados en la prestación de servicios legales. El sistema deja registro de cada etapa del proceso y reduce la burocracia del trámite tradicional.",
        en: "Trust Alliance is a LegalTech platform that brings artificial intelligence and automated workflows into legal service delivery. The system keeps a record of every stage of the process and cuts down the paperwork of traditional procedures."
    },
        tags: ["Data Analytics", "Marketing", "SaaS"],
    image: "/trust-alliance-mockup.webp",
    bannerImage: "/trust-alliance-mockup.webp",
    color: "from-blue-600/20 to-indigo-900/20" 
  },
  {
    id: "reclama-ya",
    title: { es: "ReclamaYa", en: "ReclamaYa" },
    category: { es: "LegalTech & Automatización", en: "LegalTech & Automation" },
    description: { 
        es: "Plataforma de reclamos donde brokers, productores y tramitadores trabajan en un solo sistema que asigna cada caso.", 
        en: "Claims platform where brokers, producers and handlers work in one system that assigns each case." 
    },
    fullContent: {
        es: "ReclamaYa es una plataforma para escalar operaciones legales. Maneja referidos y roles: los brokers administran a sus productores, y estos cargan y siguen sus casos. En paralelo, un panel de administración asigna las tareas a los tramitadores. Así se eliminan cuellos de botella administrativos y se acortan los tiempos de resolución.",
        en: "ReclamaYa is a platform for scaling legal operations. It handles referrals and roles: brokers manage their producers, who upload and track their cases. In parallel, an admin panel assigns tasks to handlers. This removes administrative bottlenecks and shortens resolution times."
    },
        tags: ["Automation", "Roles System", "LegalTech"],
    image: "/reclamaya-mockup.webp", 
    bannerImage: "/reclamaya-banner.webp",
    color: "from-orange-600/20 to-amber-500/20" 
  },
  {
    id: "tulex", 
    title: { es: "TuLex", en: "TuLex" },
    category: { es: "Legal Cloud SaaS", en: "Legal Cloud SaaS" },
    description: { 
        es: "Sistema en la nube para la gestión diaria de un estudio jurídico: clientes, expedientes, vencimientos y tareas.", 
        en: "Cloud system for a law firm's daily management: clients, case files, deadlines and daily tasks." 
    },
    fullContent: {
        es: "TuLex es un sistema en la nube para la gestión diaria de un estudio jurídico. Reúne en un solo lugar clientes, expedientes, vencimientos y tareas diarias, para que todo el equipo trabaje sobre la misma información desde cualquier dispositivo.",
        en: "TuLex is a cloud system for a law firm's daily management. It brings clients, case files, deadlines and daily tasks into one place, so the whole team works from the same information on any device."
    },
        tags: ["Management", "LegalTech", "Platform"],
    image: "/tulex-banner-final.webp",
    bannerImage: "/tulex-ban.webp",
    color: "from-[--color-primary]/20 to-orange-500/20" 
  },
  {
    id: "portal-asimm",
    title: { es: "Portal Sindical ASIMM", en: "ASIMM Syndicate Portal" },
    category: { es: "Plataforma Institucional", en: "Institutional Platform" },
    description: { 
        es: "Portal donde los afiliados cargan reclamos y siguen el trámite online, de la documentación a la resolución.", 
        en: "Portal where members file claims and track them online, from documents to resolution." 
    },
    fullContent: {
        es: "Portal desarrollado a medida para el Sindicato ASIMM para gestionar los reclamos de sus afiliados. El sistema digitaliza el proceso completo, desde la carga de documentación hasta la resolución, y se integra con los flujos de trabajo internos del sindicato.",
        en: "Portal built for the ASIMM union to manage its members' claims. The system digitizes the whole process, from document upload to resolution, and fits into the union's internal workflows."
    },
        tags: ["Syndicate", "Custom Portal", "Automation"],
    image: "/asimm_so.webp", 
    bannerImage: "/asimm-ban.webp",
    color: "from-red-600/20 to-rose-600/20" 
  },
  {
    id: "reclamarte",
    title: { es: "Reclamarte", en: "Reclamarte" },
    category: { es: "Sistemas ART", en: "Workers' Comp Systems" },
    description: { 
        es: "Sistema para estudios que llevan accidentes de trabajo (ART): carga de datos, seguimiento de expedientes y comunicación con el cliente.", 
        en: "System for firms handling workers' comp (ART) cases: data capture, case tracking and client communication." 
    },
    fullContent: {
        es: "Reclamarte es una solución LegalTech para estudios que llevan casos de accidentes de trabajo (ART). Digitaliza la carga de datos, simplifica el seguimiento de expedientes y ordena la comunicación entre el cliente y el estudio, para reducir los tiempos de gestión y ampliar la capacidad operativa.",
        en: "Reclamarte is a LegalTech solution for firms handling workplace accident (ART) cases. It digitizes data capture, simplifies case tracking and organizes communication between client and firm, to cut management time and expand operating capacity."
    },
        tags: ["LegalTech", "ART", "Claims"],
    image: "/reclamarte-mockup.webp", 
    bannerImage: "/reclamarte-banner.webp",
    color: "from-red-500/20 to-orange-600/20" 
  }
];

export const conceptualProjects = [
  {
    id: 'estudio-bejar',
    title: 'Estudio Bejar',
    category: 'Legal / Corporate Law',
    image: '/bejar.webp', 
    tech: ['Astro', 'Tailwind', 'Framer'],
    demoUrl: 'https://bejar-propuesta.vercel.app/'
  },
  {
    id: 'tognee-asoc',
    title: 'Tognee & Asoc.',
    category: 'Legal / Boutique Firm',
    image: '/tognee.webp',
    tech: ['Astro', 'React', 'Tailwind'],
    demoUrl: 'https://tognonato-propuesta.vercel.app/'
  },
  {
    id: 'brignaleti-abogados',
    title: 'Brignaleti Abogados',
    category: 'Legal / Civil & Family',
    image: '/brignaleti.webp',
    tech: ['Astro', 'TypeScript', 'UI/UX'],
    demoUrl: 'https://brignardello-propuesta.vercel.app/'
  },
  {
    id: 'conti-legal',
    title: 'Estudio Conti',
    category: 'Legal / Penal & Criminal',
    image: '/conti.webp',
    tech: ['Next.js', 'Tailwind', 'Motion'],
    demoUrl: 'https://contreras-propuesta.vercel.app/'
  },
  {
    id: 'dioanti-partners',
    title: 'Dioanti Partners',
    category: 'Legal / International',
    image: '/dioanti.webp',
    tech: ['Astro', 'React', 'SEO'],
    demoUrl: 'https://diodati-propuesta.vercel.app/'
  },
  {
    id: 'lm-abogados',
    title: 'LM Abogados',
    category: 'Legal / Full Service',
    image: '/lm-abogados.webp',
    tech: ['Astro', 'Tailwind', 'Vercel'],
    demoUrl: 'https://lm-propuesta.vercel.app/'
  }
];

export const deployedProjects = [
  {
    id: "mgeo",
    title: "M-GEO Abogados & Sports",
    category: { es: "Derecho Deportivo & Corporativo", en: "Sports & Corporate Law" },
    service: "Plataforma Digital Premium",
    liveUrl: "#", 
  },
  {
    id: "sp-abogados",
    title: "SF Abogados",
    category: { es: "El compromiso que exige tu caso", en: "The commitment your case demands" },
    service: "Desarrollo High-End",
    liveUrl: "#", 
  },
  {
    id: "estudio-sevilla",
    title: "Estudio de Sevilla",
    category: { es: "Indemnizaciones accidentes de moto", en: "Motorcycle accident compensation" },
    service: "Presencia Digital",
    liveUrl: "#", 
  }
];

export const clientLogos = [
  { 
    name: "Trust Alliance", 
    type: "code", 
    content: `
      <div class="flex items-center gap-3.5 text-white select-none">
        <img src="/clients/trustalliance-isotipo.svg" alt="" class="h-8 md:h-9 w-auto shrink-0" />
        <div class="flex flex-col justify-center text-left">
            <span class="text-sm md:text-base font-bold leading-none tracking-widest uppercase block">TRUST ALLIANCE</span>
            <span class="text-[5px] md:text-[6px] tracking-[0.2em] uppercase font-bold mt-1 text-gray-400 block">LEGALTECH</span>
        </div>
      </div>
    `
  },
  { 
    name: "ReclamaYa", 
    type: "code", 
    content: `
      <div class="flex items-center gap-3 select-none">
        <img src="/clients/reclamaya-isotipo.svg" alt="" class="h-8 md:h-10 w-auto" />
        <img src="/clients/reclamaya-palabra.svg" alt="ReclamaYa" class="h-8 md:h-10 w-auto" />
      </div>
    `
  },
  { 
    name: "Reclamarte", 
    type: "code", 
    content: `
      <div class="flex items-center gap-3 select-none">
        <img src="/clients/reclamarte-isotipo.svg" alt="" class="h-8 md:h-10 w-auto" />
        <img src="/clients/reclamarte-palabra.svg" alt="Reclamarte" class="h-8 md:h-10 w-auto" />
      </div>
    `
  },
  { 
    name: "MGEO Abogados", 
    type: "code", 
    content: `
      <div class="flex items-center gap-3 text-white select-none">
        <div class="w-8 h-8 md:w-10 md:h-10 shrink-0">
            <img src="/logo-abogados.webp" alt="MGEO Abogados" class="w-full h-full object-contain" />
        </div>
        <div class="flex flex-col justify-center text-left">
            <span class="text-sm md:text-base font-bold leading-none tracking-widest uppercase block">MGEO ABOGADOS</span>
            <span class="text-[5px] md:text-[6px] tracking-[0.2em] uppercase font-bold mt-1 text-gray-400 block">ESTUDIO JURÍDICO</span>
        </div>
      </div>
    `
  },
  { 
    name: "MGEO Sports", 
    type: "code", 
    content: `
      <div class="flex items-center gap-3 text-white select-none">
        <div class="w-8 h-8 md:w-10 md:h-10 shrink-0">
            <img src="/logo-sports.webp" alt="MGEO Sports" class="w-full h-full object-contain" />
        </div>
        <div class="flex flex-col justify-center text-left">
            <span class="text-sm md:text-base font-bold leading-none tracking-widest uppercase block">MGEO SPORTS</span>
            <span class="text-[5px] md:text-[6px] tracking-[0.2em] uppercase font-bold mt-1 text-gray-400 block">GESTIÓN DEPORTIVA</span>
        </div>
      </div>
    `
  },
  { 
    name: "Vanguardia Seguros", 
    type: "code", 
    content: `
      <div class="flex items-center gap-3 text-white select-none">
        <div class="w-8 h-8 md:w-10 md:h-10 shrink-0">
            <img 
                src="/LogoVanguardiaBlanco.webp" 
                alt="Vanguardia Seguros" 
                class="w-full h-full object-contain" 
            />
        </div>
        <div class="flex flex-col justify-center text-left">
            <span class="text-sm md:text-base font-bold leading-none tracking-widest uppercase block">
              VANGUARDIA
            </span>
            <span class="text-[5px] md:text-[6px] tracking-[0.2em] uppercase font-bold mt-1 text-gray-400 block">
              ASESORES DE SEGUROS
            </span>
        </div>
      </div>
    `
  },
];