// Everything the site says about the career lives in this file. The resume page,
// the skill links in the sidebar and the logos on the about page all read from it.
// A skill counts as "used at" a company when it is listed in that job's `stack`.

export const jobs = [
  {
    id: "dengage",
    company: "Dengage",
    place: "MarTech, SaaS",
    role: "Senior Frontend Developer",
    dates: "Jul 2025 – Sep 2026",
    points: [
      "Built and maintained a marketing and customer-engagement web app in Vue.js and Vuex with micro-frontends.",
      "Used LogRocket session replays to reproduce and fix the problems users reported.",
      "Delivered in sprints with an agile team, with work planned and tracked in Jira.",
    ],
    stack: ["Vue.js", "Vuex", "Micro-frontends", "LogRocket", "Jira"],
  },
  {
    id: "argentex",
    company: "Argentex",
    place: "Fintech, London, UK (remote contract)",
    role: "Senior Frontend Developer",
    dates: "Nov 2024 – Jul 2025",
    points: [
      "Led the recovery of a malfunctioning FX trading dashboard, then proposed and delivered its rewrite from Angular micro-frontends to one modular React app.",
      "Built data-heavy trading screens with filtering, sorting and pagination, on React Query and Zustand.",
      "Contributed to the design system in Angular Material and shadcn/ui, and added Sentry for faster triage.",
    ],
    stack: ["React", "TypeScript", "Angular", "Micro-frontends", "Nx", "TanStack Router", "React Query", "Zustand", "NgRx", "Tailwind CSS", "shadcn/ui", "Storybook", "Sentry"],
  },
  {
    id: "keytours",
    company: "Keytours Vacations",
    place: "Travel, Fairfax, USA (remote)",
    role: "Senior Frontend Developer",
    dates: "Jul 2024 – Dec 2024",
    points: [
      "Cut a production build of more than 180 MB to 14 MB by splitting styles into modules and removing dead code.",
      "Built reusable Angular components for the CMS and booking screens, with NgRx and DevExpress.",
      "Introduced shared design-system elements and mentored the team on clean architecture.",
    ],
    stack: ["Angular", "TypeScript", "NgRx", "Angular Material", "DevExpress", "Bootstrap", "Azure DevOps"],
  },
  {
    id: "ge",
    company: "GE Vernova (General Electric)",
    shortName: "GE Vernova",
    place: "Istanbul, Türkiye (remote)",
    role: "Full-stack Developer",
    dates: "Jul 2022 – Sep 2024",
    points: [
      "Built and modernised two internal factory systems used across several GE production plants.",
      "Built backend services and REST APIs with Java Spring Boot on PostgreSQL and Oracle.",
      "Built the front end in Angular and Vue.js as micro-frontends with shared UI modules.",
      "Kept unit-test coverage at 80% or higher with Jasmine, SonarQube and Husky, and released through Jenkins.",
    ],
    stack: ["Java", "Spring Boot", "PostgreSQL", "Oracle", "Angular", "Vue.js", "TypeScript", "NgRx", "Redux", "Micro-frontends", "AWS", "Jenkins", "SonarQube"],
    springBoot: "Factory systems used across several GE plants. Services and REST APIs on PostgreSQL and Oracle.",
  },
  {
    id: "sword",
    company: "Sword Group, for the European Commission",
    shortName: "European Commission",
    place: "Athens (remote contract)",
    role: "Senior Full-stack Developer",
    dates: "Aug 2023 – Aug 2024",
    points: [
      "Worked on the European Commission’s archive and document-management platform, with Java Spring Boot microservices behind an Angular 15 and NgRx front end.",
      "Introduced a component-based UI built on the Commission’s eUI components.",
      "Kept unit-test coverage at 80% or higher, with SonarQube checks and Bamboo pipelines to Dev, Stage and Prod.",
    ],
    stack: ["Java", "Spring Boot", "Angular", "TypeScript", "NgRx", "eUI", "Jasmine", "SonarQube", "Bamboo", "Bitbucket"],
    springBoot: "The archive and document platform, built through Sword Group. Microservices behind an Angular front end.",
  },
  {
    id: "turkpages",
    company: "Turkpages",
    place: "B2B directory, Izmir, Türkiye (remote)",
    role: "Frontend Engineer",
    dates: "Sep 2019 – Aug 2022",
    points: [
      "Built a Canva-style design tool in Fabric.js that small businesses use for business cards and Instagram stories.",
      "Built and maintained REST services in Go with the Gin framework.",
      "Moved legacy pages to Nuxt.js for server-side rendering and worked on the Angular admin dashboards.",
    ],
    stack: ["Vue.js", "Nuxt.js", "Vuex", "Angular", "NgRx", "PrimeNG", "TypeScript", "Go", "Gin", "Fabric.js", "GitLab CI/CD"],
  },
  {
    id: "ekinoks",
    company: "Ekinoks Software",
    shortName: "Ekinoks, defence",
    place: "Defence, Ankara, Türkiye",
    role: "Software Engineer",
    dates: "Sep 2018 – Jul 2019",
    points: [
      "Worked as a full-stack Java Spring Boot and Angular developer on a defence-sector platform.",
      "Connected Angular to REST services in a high-compliance environment, with secure code reviews and formal QA.",
    ],
    stack: ["Java", "Spring Boot", "Angular", "TypeScript", "REST"],
    springBoot: "A defence-sector platform. Full stack with Angular, in a high-compliance environment.",
  },
  {
    id: "eseye",
    company: "Eseye",
    place: "IoT and telecom, London, UK (contract)",
    role: "Senior Frontend Developer, then Team Lead",
    freelance: true,
    points: [
      "Worked on an IoT connectivity platform whose micro-frontends combine Angular, React and Vue.",
      "Promoted to Team Lead of 5–6 engineers: set refactoring standards, simplified the stack, ran standups and oversaw hiring.",
    ],
    stack: ["Angular", "React", "Vue.js", "Next.js", "TypeScript", "NGXS", "Micro-frontends", "GitLab CI/CD", "AWS"],
  },
  {
    id: "ekip",
    company: "EKIP.co",
    place: "Cyprus (remote contract)",
    role: "Frontend Developer",
    dates: "Jan 2018 – Sep 2018",
    freelance: true,
    points: [
      "Built the product from scratch as the only front-end developer, in Angular with server-side rendering.",
      "Delivered the MVP in six months, with real-time Firebase sync and Google and Facebook sign-in.",
    ],
    stack: ["Angular", "Angular Universal", "TypeScript", "Firebase", "Bootstrap"],
  },
  {
    id: "invemo",
    company: "Invemo",
    place: "HealthTech, California, USA (remote)",
    role: "Frontend Developer",
    dates: "Dec 2017 – Mar 2018",
    freelance: true,
    points: ["Built pulseprotocol.com, a patient dashboard for medical tourism, with React, MobX and Next.js on a Node.js backend."],
    stack: ["React", "Next.js", "MobX", "Node.js"],
  },
  {
    id: "modaramo",
    company: "Modaramo Media",
    place: "New York, USA (remote contract)",
    role: "Frontend Developer",
    dates: "Dec 2016 – Dec 2017",
    freelance: true,
    points: ["Built rambly.com, a content platform for influencers, with React, React Native and Next.js on a Node.js backend."],
    stack: ["React", "React Native", "Next.js", "Node.js"],
  },
];

export const education = {
  id: "metu",
  company: "Middle East Technical University (METU)",
  place: "Ankara, Türkiye",
  role: "BSc in Computer Engineering",
  dates: "2013 – 2019",
};

export const internships = [
  "Enerjisa: SAP MM testing and documentation",
  "GBG: test automation in the QA team, and an internal testing tool in C#",
];

export const talkingPoints = [
  ["180 MB to 14 MB", "The production build at Keytours Vacations, after I split the styles into modules and removed the dead code."],
  ["80%+ coverage", "Unit tests on the GE and European Commission projects, enforced with SonarQube."],
  ["Angular to React", "The rewrite of a failing FX trading dashboard at Argentex in London. I proposed it, then delivered it."],
  ["5–6 engineers", "The team I led at Eseye in London, after starting there as a developer. I set the standards and oversaw hiring."],
  ["Six months", "From scratch to MVP at EKIP.co, as the only front-end developer."],
];

export const toolbox = [
  ["Back end", "Java, Spring Boot, Hibernate, MyBatis, REST APIs, Go (Gin), Node.js, NestJS"],
  ["Databases", "PostgreSQL, Oracle"],
  ["Front end", "TypeScript, JavaScript, Angular, React, Next.js, Remix, Vue.js, Nuxt.js"],
  ["State", "NgRx, NGXS, Angular Signals, Redux, Zustand, React Query, MobX, Vuex, Pinia"],
  ["UI", "Angular Material, PrimeNG, DevExpress, Tailwind CSS, shadcn/ui, MUI, Bootstrap, SCSS"],
  ["Testing", "Jasmine, Jest, Vitest, React Testing Library, Playwright, Cypress, SonarQube"],
  ["Delivery", "Jenkins, Bamboo, GitLab CI/CD, GitHub Actions, Azure DevOps, AWS"],
  ["AI tools", "Claude Code and Cursor, daily since 2024"],
];

export const jobsWith = (skill) => jobs.filter((job) => job.stack.includes(skill));

export const resumeLink = (skill) => `/resume?stack=${encodeURIComponent(skill)}`;

export const CV_FILE = `${process.env.PUBLIC_URL}/Sebahattin_Ozdemir_CV.pdf`;
