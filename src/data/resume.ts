import type { Resume } from '@/types/resume'
import { resumeSchema } from '@/lib/resume-schema'

export const resume: Resume = resumeSchema.parse({
  profile: {
    firstName: 'Štěpán',
    lastName: 'Krouský',
    title: 'QA Automation Engineer | Full Stack Web Developer',
    location: 'Turnov, Czech Republic',
    drivingLicense: 'Category B',
    availability: 'Open to opportunities',
  },

  summary:
    'QA Automation Engineer with experience developing Python-based automated testing for automotive infotainment systems and building production web applications using React, Next.js, and TypeScript. Experienced across corporate, contract, and freelance environments within international agile teams.',

  experience: [
    {
      id: 'exp-1',
      company: 'Entry Engineering s.r.o.',
      position: 'Quality Assurance Automation Engineer',
      employmentType: 'Contract',
      location: 'Mladá Boleslav, Central Bohemia, Czech Republic · Hybrid',
      startDate: '2025-09-01',
      description:
        'Python test automation for CARIAD automotive infotainment and connectivity across 4 projects (2 WP1, 2 WP2), including Codebeamer-driven campaign generation wired into bench CI. After a 1-year full-time contract, I continue as a B2B contractor.',
      responsibilities: [
        'Develop and maintain automated test suites in Python for automotive infotainment and connectivity systems in CARIAD projects',
        'Design and implement Smoke, Sanity, and regression test scenarios from Codebeamer specifications',
        'Built a Codebeamer-driven campaign generator (own repo): export test cases by testset ID, render executable campaigns with Jinja2, validate inputs, prepare configurable bench environments (including GitHub ref branches), execute, and publish logs as GitHub Actions artifacts',
        'Wired campaign generation into the existing multi-step bench workflow (booking → flash software → prepare bench → campaign run → end booking) so teams can start runs from CI',
        'Upgraded the nightly (~01:00) Codebeamer sync so campaign definitions stay updated when specifications change',
        'Enabled teams to generate and run campaigns from a Codebeamer ID, including merging test cases from different projects into one final campaign',
        'Execute and monitor automated test campaigns on local and remote test benches',
        'Analyze test results, investigate logs, and report defects through Jira in collaboration with international QA and development teams',
        'Manage test automation code, pull requests, and peer reviews via GitHub',
        'Configure test environments and maintain UI automation elements using PLATIN, TestHub, and UIAutomatorViewer',
      ],
      achievements: [
        'Contributed to a team test automation suite of 300+ automated test cases across 4 CARIAD projects',
        'Designed and shipped Codebeamer-to-campaign generation and CI bench execution used by the team, with multi-project test-case merge support',
      ],
      printHighlights: [
        'Python test automation for CARIAD infotainment and connectivity - 300+ automated cases across 4 projects (2 WP1, 2 WP2)',
        'Built Codebeamer-to-campaign generation (Jinja2) with validation, CI bench execution, nightly sync, and multi-project test-case merge',
        'Design Smoke, Sanity, and regression tests from Codebeamer; run campaigns on local and remote benches',
        'Analyze logs, report defects in Jira, and work with international QA and development teams',
        'Continued as a B2B contractor after a 1-year full-time contract',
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
      position: 'Web Developer & IT Administrator',
      employmentType: 'Contract',
      location: 'Czech Republic',
      startDate: '2024-09-01',
      endDate: '2025-01-31',
      description:
        'Delivered the company website on a freelance contract, then stayed on to build internal tools and help with IT when needed.',
      responsibilities: [
        "Designed, developed, and deployed the company's public-facing website",
        'Built internal software tools the company continues to use',
        'Assisted with day-to-day IT issues and technical support',
      ],
      achievements: [
        "Designed, developed, and deployed the company's public website",
        'Developed internal business applications supporting logistics operations',
      ],
      printHighlights: [
        "Designed, developed, and deployed the company's public website",
        'Built internal logistics tools still in daily use, plus day-to-day IT support',
      ],
      technologies: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Node.js'],
    },
    {
      id: 'exp-3',
      company: 'Self-employed',
      position: 'Full Stack Web Developer',
      employmentType: 'Freelance',
      location: 'Turnov, Liberec, Czech Republic · Remote',
      startDate: '2024-01-01',
      description:
        'Independent full-stack web development for clients, delivering production applications from requirements through deployment.',
      responsibilities: [
        'Designed and delivered full-stack web applications for multiple clients from requirements through deployment',
        'Built responsive frontends, REST APIs, and database integrations using modern JavaScript stacks',
        'Managed project scope, timelines, and client communication as sole developer',
      ],
      achievements: [
        'Delivered production websites and web applications across diverse client engagements since 2024',
      ],
      printHighlights: [
        'Delivered production full-stack web apps for clients from requirements through deployment',
        'Built responsive frontends, REST APIs, and database integrations as the sole developer',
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
      location: 'Czech Republic',
      startDate: '2023-07-01',
      endDate: '2023-08-31',
      description:
        'Started with a two-week school internship in frontend development; the collaboration worked well for both sides, so I continued over the summer holidays as a part-time developer.',
      responsibilities: [
        'Completed a two-week school internship building the company website frontend with React and Material UI',
        'Continued over the summer holidays as a part-time frontend developer after a successful initial collaboration',
        'Built responsive interfaces and reusable UI components from design specifications',
      ],
      achievements: [
        'Turned a short school internship into a summer part-time engagement based on mutual satisfaction with the collaboration',
      ],
      printHighlights: [
        'Built the company website frontend in React and Material UI during a school internship, then stayed on as a summer part-time developer',
      ],
      technologies: ['React', 'MUI', 'JavaScript', 'TypeScript'],
    },
  ],

  projects: [
    {
      id: 'proj-1',
      title: 'Discord Gambling Hub',
      description:
        'A multi-repo Discord casino and virtual economy platform: European roulette and interactive sessions with computed RTP, gated ATM and ledger, VIP/predictions/raffles/quests, a Next.js admin with a read-only presentation demo, and one shared TypeScript package.',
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
        'A self-hosted Next.js portfolio platform running on a custom VPS with subdomain-based services, GitHub Actions deployment, and lightweight interactive features such as achievements and internal tools.',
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
      degree: 'Secondary School Diploma (Maturita)',
      field: 'Information Technology',
      location: 'Czech Republic',
      startDate: '2020-09-01',
      endDate: '2024-06-30',
      description:
        'Four-year secondary technical education in information technology, programming, and software development.',
      achievements: [
        'Developed graduation projects in web and software development',
      ],
    },
  ],

  certifications: [],

  languages: [
    { language: 'Czech', level: 'Native' },
    { language: 'English', level: 'Professional' },
  ],

  contact: {
    email: 'stepan.krousky@seznam.cz',
    location: 'Turnov, Czech Republic',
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
    locale: 'en_US',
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
