import type { Resume } from '@/types/resume'
import { resumeSchema } from '@/lib/resume-schema'

export const resumeCs: Resume = resumeSchema.parse({
  profile: {
    firstName: 'Štěpán',
    lastName: 'Krouský',
    title: 'QA Automation Engineer | Full Stack Web Developer',
    location: 'Turnov, Česká republika',
    drivingLicense: 'Skupina B',
    availability: 'Open to opportunities',
  },

  summary:
    'QA Automation Engineer se zkušenostmi s vývojem automatizovaného testování v Pythonu pro automobilové infotainment systémy a tvorbou produkčních webových aplikací v React, Next.js a TypeScript. Zkušenosti z korporátního prostředí, kontraktů i freelance spolupráce v mezinárodních agilních týmech.',

  experience: [
    {
      id: 'exp-1',
      company: 'Entry Engineering s.r.o.',
      position: 'QA Automation Engineer',
      employmentType: 'Contract',
      location: 'Mladá Boleslav, Středočeský kraj, Česká republika · Hybrid',
      startDate: '2025-09-01',
      description:
        'Automatizace testů v Pythonu pro CARIAD automotive infotainment a konektivitu napříč 4 projekty (2× WP1, 2× WP2), včetně generování kampaní z Codebeamer napojeného na CI bench workflow. Po roce na HPP pokračuji na B2B kontraktu (IČO).',
      responsibilities: [
        'Vyvíjel a udržoval automatizované testovací scénáře v Pythonu pro automobilové infotainment a konektivní systémy v projektech CARIAD',
        'Navrhoval a implementoval Smoke, Sanity a regresní testovací scénáře podle specifikací v Codebeamer',
        'Postavil generátor kampaní řízený Codebeamer (vlastní repo): export test case podle testset ID, generování spustitelných kampaní přes Jinja2, validace, příprava konfigurovatelného bench prostředí (včetně GitHub ref větví), spuštění a publikace logů jako GitHub Actions artifacts',
        'Napojil generování kampaní na existující vícestupňový bench workflow (booking → flash SW → příprava benče → běh kampaně → ukončení bookingu), aby týmy mohly spouštět běhy z CI',
        'Upgradoval noční (~01:00) synchronizaci s Codebeamer tak, aby se definice kampaní aktualizovaly při změnách specifikací',
        'Umožnil týmům generovat a spouštět kampaně z Codebeamer ID včetně sloučení test case z různých projektů do jedné finální kampaně',
        'Spouštěl a monitoroval automatizované testovací kampaně na lokálních i vzdálených testovacích benchích',
        'Analyzoval výsledky testů, zkoumal logy a hlásil chyby přes Jira ve spolupráci s mezinárodními QA a vývojovými týmy',
        'Spravoval testovací automatizaci, pull requesty a peer review přes GitHub',
        'Konfiguroval testovací prostředí a udržoval UI automační prvky pomocí PLATIN, TestHub a UIAutomatorViewer',
      ],
      achievements: [
        'Podílel se na týmové testovací automatizaci zahrnující 300+ automatizovaných testovacích případů napříč 4 projekty CARIAD',
        'Navrhl a dodal generování kampaní z Codebeamer a CI spouštění na benči používané týmem, včetně sloučení test case z více projektů',
      ],
      printHighlights: [
        'Automatizace testů v Pythonu pro CARIAD infotainment a konektivitu - 300+ automatizovaných případů napříč 4 projekty (2× WP1, 2× WP2)',
        'Postavil generování kampaní z Codebeamer (Jinja2) s validací, CI během na benči, noční sync a sloučením test case z více projektů',
        'Smoke, Sanity a regresní scénáře podle Codebeamer; kampaně na lokálních i vzdálených benchích',
        'Analýza logů, reportování chyb v Jira a spolupráce s mezinárodními QA a vývojovými týmy',
        'Po roce na HPP pokračuji na B2B kontraktu (IČO)',
      ],
      technologies: [
        'Python',
        'uv',
        'Jinja2',
        'Test Automation',
        'Jira',
        'GitHub',
        'GitHub Actions',
        'Git',
        'Codebeamer',
        'CARIAD',
      ],
    },
    {
      id: 'exp-2',
      company: 'Wassa logistic s.r.o.',
      position: 'Web Developer & IT Administrátor',
      employmentType: 'Contract',
      location: 'Česká republika',
      startDate: '2024-09-01',
      endDate: '2025-01-31',
      description:
        'Na základě freelance kontraktu vyvinul firemní web, následně pokračoval ve vývoji interních nástrojů a IT podpoře.',
      responsibilities: [
        'Navrhl, vyvinul a nasadil veřejný firemní web',
        'Vytvořil interní softwarové nástroje, které firma denně používá',
        'Pomáhal s každodenními IT problémy a technickou podporou',
      ],
      achievements: [
        'Navrhl, vyvinul a nasadil veřejný firemní web',
        'Vyvinul interní business aplikace podporující logistické operace',
      ],
      printHighlights: [
        'Navrhl, vyvinul a nasadil veřejný firemní web',
        'Vytvořil interní logistické nástroje, které firma denně používá, a zajišťoval IT podporu',
      ],
      technologies: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Node.js'],
    },
    {
      id: 'exp-3',
      company: 'OSVČ',
      position: 'Full Stack Web Developer',
      employmentType: 'Freelance',
      location: 'Turnov, Liberecký kraj, Česká republika · Remote',
      startDate: '2024-01-01',
      description:
        'Samostatný full-stack vývoj webových aplikací pro klienty - od analýzy požadavků až po nasazení do produkce.',
      responsibilities: [
        'Navrhoval a dodával full-stack webové aplikace pro více klientů od požadavků až po nasazení',
        'Vytvářel responzivní frontend, REST API a databázové integrace v moderních JavaScript stacku',
        'Jako jediný vývojář řídil rozsah projektu, termíny a komunikaci s klientem',
      ],
      achievements: [
        'Od roku 2024 dodal produkční weby a webové aplikace pro různé klienty',
      ],
      printHighlights: [
        'Dodával produkční full-stack webové aplikace pro klienty od požadavků až po nasazení',
        'Vytvářel responzivní frontend, REST API a databázové integrace jako jediný vývojář',
      ],
      technologies: [
        'Next.js',
        'TypeScript',
        'Node.js',
        'Express',
        'Tailwind CSS',
        'Prisma',
        'PostgreSQL',
        'MongoDB',
        'Git',
        'Figma',
      ],
    },
    {
      id: 'exp-4',
      company: 'EFG CZ spol. s r.o.',
      position: 'Frontend Developer',
      employmentType: 'Internship',
      location: 'Česká republika',
      startDate: '2023-07-01',
      endDate: '2023-08-31',
      description:
        'Nejprve čtrnáctidenní školní praxe ve frontend vývoji; spolupráce se oběma stranám líbila, proto jsem přes letní prázdniny pokračoval na brigádě jako frontend developer.',
      responsibilities: [
        'Absolvoval čtrnáctidenní školní praxi - vývoj frontendu firemního webu v React a Material UI',
        'Po úspěšné úvodní spolupráci pokračoval přes letní prázdniny na brigádě jako frontend developer',
        'Vytvářel responzivní rozhraní a znovupoužitelné UI komponenty podle designových specifikací',
      ],
      achievements: [
        'Krátkou školní praxi rozšířil na letní brigádu na základě vzájemné spokojenosti se spoluprací',
      ],
      printHighlights: [
        'Vyvinul frontend firemního webu v React a Material UI během školní praxe, poté pokračoval na letní brigádě',
      ],
      technologies: ['React', 'MUI', 'JavaScript', 'TypeScript'],
    },
  ],

  projects: [
    {
      id: 'proj-1',
      title: 'Discord Gambling Hub',
      description:
        'Multi-repo Discord kasino a virtuální ekonomika: evropská ruleta a interaktivní sessiony s počítaným RTP, ATM a ledger se schvalováním, VIP/predikce/raffly/questy, Next.js admin s prezentačním demem pouze pro čtení a sdílený TypeScript balíček.',
      image: '/projects/discord-gambling-bot-v2.png',
      technologies: [
        'Next.js',
        'TypeScript',
        'Node.js',
        'Discord.js',
        'MongoDB',
        'Mongoose',
        'Zod',
        'NextAuth',
        'Tailwind',
        'Vitest',
        'PM2',
      ],
      liveUrl: 'https://dc-gambling-client.vercel.app',
      githubUrl: 'https://github.com/krouskystepan/gambling-bot-discord',
      portfolioUrl:
        'https://www.krouskystepan.com/projects/discord-gambling-hub',
    },
    {
      id: 'proj-2',
      title: 'Portfolio Platform',
      description:
        'Self-hosted Next.js portfolio platforma běžící na vlastním VPS se službami na subdoménách, nasazením přes GitHub Actions a lehkými interaktivními funkcemi jako achievements a interní nástroje.',
      image: '/projects/portfolio-v2.png',
      technologies: [
        'Next.js',
        'TypeScript',
        'Node.js',
        'PM2',
        'Nginx',
        'VPS',
        'GitHub Actions',
      ],
      liveUrl: 'https://www.krouskystepan.com',
      portfolioUrl: 'https://www.krouskystepan.com/projects/portfolio-platform',
    },
  ],

  skills: [
    {
      category: 'Languages',
      skills: ['TypeScript', 'JavaScript', 'Python', 'Java'],
    },
    {
      category: 'Frontend',
      skills: [
        'React',
        'Next.js',
        'Tailwind CSS',
        'MUI',
        'SCSS',
        'HTML',
        'CSS',
      ],
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express.js', 'REST APIs'],
    },
    {
      category: 'Databases',
      skills: ['MySQL', 'MariaDB', 'PostgreSQL', 'MongoDB', 'SQL'],
    },
    {
      category: 'Testing',
      skills: ['QA Automation', 'Jira', 'Codebeamer'],
    },
    {
      category: 'DevOps',
      skills: ['Git', 'GitHub', 'GitHub Actions', 'CI/CD', 'Bash'],
    },
    {
      category: 'Cloud',
      skills: ['Vercel', 'Custom VPS', 'Firebase'],
    },
    {
      category: 'Platforms',
      skills: ['Linux', 'macOS', 'Windows'],
    },
    {
      category: 'Tools',
      skills: ['Figma', 'VS Code', 'Postman'],
    },
  ],

  education: [
    {
      id: 'edu-1',
      institution: 'Střední průmyslová škola',
      degree: 'Maturita',
      field: 'Informační technologie',
      location: 'Česká republika',
      startDate: '2020-09-01',
      endDate: '2024-06-30',
      description:
        'Čtyřleté střední technické vzdělání v oboru informačních technologií, programování a vývoje software.',
      achievements: [
        'Vyvinul maturitní projekty v oblasti webového a softwarového vývoje',
      ],
    },
  ],

  certifications: [],

  languages: [
    { language: 'Čeština', level: 'Native' },
    { language: 'Angličtina', level: 'Professional' },
  ],

  contact: {
    email: 'stepan.krousky@seznam.cz',
    location: 'Turnov, Česká republika',
    website: 'https://krouskystepan.com',
  },

  socialLinks: [
    {
      platform: 'GitHub',
      label: 'GitHub',
      url: 'https://github.com/krouskystepan',
    },
    {
      platform: 'LinkedIn',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/krouskystepan',
    },
    {
      platform: 'Portfolio',
      label: 'Portfolio',
      url: 'https://www.krouskystepan.com',
    },
  ],

  metadata: {
    canonicalUrl: 'https://cv.krouskystepan.com',
    locale: 'cs_CZ',
    keywords: [
      'QA Automation Engineer',
      'Test Automation',
      'QA Automation',
      'Python',
      'CARIAD',
      'Automotive Testing',
      'React',
      'Next.js',
      'TypeScript',
      'Turnov',
      'Czech Republic',
    ],
  },
})
