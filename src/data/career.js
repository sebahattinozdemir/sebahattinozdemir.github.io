// Everything the site says about the career lives in this file, and the CV file is
// built from it too. The resume page, the skill links in the sidebar and the logos
// on the about page all read from it.
// A skill counts as "used at" a company when it is listed in that job's `stack`.

export const profile = {
  title: "Senior Full-stack Engineer & Team Lead",
  focus: "Java Spring Boot, Angular, React",
  summary:
    "Senior full-stack engineer and team lead with 9+ years of experience: Java Spring Boot on the back end, Angular or React on the front. I modernise systems that have to keep running, set the standards for the team, and use AI coding agents every day, with tests and code review deciding what ships.",
  highlights: [
    "Moving a shared back end at Allianz Türkiye into Java Spring Boot microservices, one endpoint at a time.",
    "Led a team of 5–6 engineers at Eseye: set the standards, ran standups and oversaw hiring.",
    "Proposed and delivered the Angular-to-React rewrite of an FX trading dashboard at Argentex, London.",
    "Cut a production build from 180 MB to 14 MB at Keytours Vacations.",
    "Kept unit-test coverage at 80% or higher on the GE and European Commission projects.",
    "Use Claude Code and Cursor daily since 2024, with a custom agent skill for service migrations.",
  ],
};

export const jobs = [
  {
    id: "allianz",
    company: "Allianz Türkiye",
    shortName: "Allianz Türkiye",
    place: "Insurance, Istanbul, Türkiye (remote contract)",
    role: "Senior Full-stack Engineer",
    dates: "2026 – present",
    points: [
      "Moving a shared insurance library into Java Spring Boot microservices (Java 21) with the strangler fig pattern: each endpoint can switch back to the old code, so the business keeps running.",
      "Took a new service to the test environment: Docker, Helm on Kubernetes, Bamboo pipeline, 96% test coverage.",
      "Built the Angular screens for policy changes on the new back end, in an Nx workspace with Vitest.",
      "Prepared the executive presentation of the migration plan, its effort and its risks.",
      "Use AI coding agents for the repetitive work and check every endpoint against the original before release.",
    ],
    stack: ["Java", "Spring Boot", "Microservices", "Oracle", "Docker", "Kubernetes", "Helm", "JUnit", "Angular", "TypeScript", "Nx", "Vitest", "Bamboo", "SonarQube"],
    springBoot: "A shared insurance back end, split into microservices on Java 21 while it keeps running.",
  },
  {
    id: "dengage",
    company: "Dengage",
    place: "MarTech, SaaS (contract)",
    role: "Senior Frontend Developer",
    dates: "2025 – 2026",
    points: [
      "Built and maintained a marketing and customer-engagement web app in Vue.js and Vuex with micro-frontends.",
      "Used LogRocket session replays to reproduce and fix the problems users reported.",
    ],
    stack: ["Vue.js", "Vuex", "Micro-frontends", "LogRocket", "Jira"],
  },
  {
    id: "argentex",
    company: "Argentex",
    place: "Fintech, London, UK (remote contract)",
    role: "Senior Frontend Developer",
    dates: "2024 – 2025",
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
    dates: "2024",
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
    dates: "2022 – 2024",
    points: [
      "Built and modernised internal factory systems used across several GE production plants.",
      "Built backend services and REST APIs with Java Spring Boot on PostgreSQL and Oracle.",
      "Built the front end in Angular and Vue.js as micro-frontends (Webpack Module Federation) with shared UI modules, and moved legacy screens from React to Vue.",
      "Kept unit-test coverage at 80% or higher with Jasmine, SonarQube and Husky, and released through Jenkins.",
    ],
    stack: ["Java", "Spring Boot", "PostgreSQL", "Oracle", "Angular", "Vue.js", "TypeScript", "NgRx", "Redux", "Micro-frontends", "AWS", "Jenkins", "SonarQube"],
    springBoot: "Factory systems used across several GE plants. Services and REST APIs on PostgreSQL and Oracle.",
  },
  {
    id: "sword",
    company: "Sword Group (European Commission)",
    shortName: "European Commission",
    place: "Athens (contract)",
    role: "Senior Full-stack Developer",
    dates: "2023 – 2024",
    points: [
      "Worked on the European Commission’s archive and document-management platform, with Java Spring Boot microservices behind an Angular 15 and NgRx front end.",
      "Introduced a component-based UI built on the Commission’s eUI components.",
      "Kept unit-test coverage at 80% or higher, with SonarQube checks and Bamboo pipelines to Dev, Stage and Prod.",
    ],
    stack: ["Java", "Spring Boot", "Microservices", "Angular", "TypeScript", "NgRx", "eUI", "Jasmine", "SonarQube", "Bamboo", "Bitbucket"],
    springBoot: "The archive and document platform, built through Sword Group. Microservices behind an Angular front end.",
  },
  {
    id: "turkpages",
    company: "Turkpages",
    place: "B2B directory, Izmir, Türkiye (remote)",
    role: "Frontend Engineer",
    dates: "2019 – 2022",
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
    dates: "2018 – 2019",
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
      "Promoted to Team Lead of 5–6 engineers: set refactoring standards, ran standups and oversaw hiring.",
    ],
    stack: ["Angular", "React", "Vue.js", "Next.js", "TypeScript", "NGXS", "Micro-frontends", "GitLab CI/CD", "AWS"],
  },
  {
    id: "ekip",
    company: "EKIP.co",
    place: "Cyprus (remote contract)",
    role: "Frontend Developer",
    dates: "2018",
    freelance: true,
    points: [
      "Built the front end on my own, in Angular with server-side rendering and Firebase. MVP in six months.",
    ],
    stack: ["Angular", "Angular Universal", "TypeScript", "Firebase", "Bootstrap"],
  },
  {
    id: "invemo",
    company: "Invemo",
    place: "HealthTech, California, USA (remote)",
    role: "Frontend Developer",
    dates: "2017 – 2018",
    freelance: true,
    points: ["Built pulseprotocol.com, a patient dashboard for medical tourism, with React, MobX and Next.js."],
    stack: ["React", "Next.js", "MobX", "Node.js"],
  },
  {
    id: "modaramo",
    company: "Modaramo Media",
    place: "New York, USA (remote contract)",
    role: "Frontend Developer",
    dates: "2016 – 2017",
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
  ["No big bang", "How the move at Allianz Türkiye works: one endpoint at a time, with a switch back to the old code."],
  ["5–6 engineers", "The team I led at Eseye in London, after starting there as a developer. I set the standards and oversaw hiring."],
  ["AI in daily work", "What I hand to Claude Code and Cursor, and what I check before anything ships."],
  ["180 MB to 14 MB", "The production build at Keytours Vacations, after I split the styles into modules and removed the dead code."],
  ["80%+ coverage", "Unit tests on the GE and European Commission projects, enforced with SonarQube."],
  ["Angular to React", "The rewrite of a failing FX trading dashboard at Argentex in London. I proposed it, then delivered it."],
];

export const toolbox = [
  ["Back end", "Java 21, Spring Boot, microservices, REST APIs, Hibernate, MyBatis, Go (Gin), Node.js, NestJS"],
  ["Front end", "TypeScript, JavaScript, Angular, React, Next.js, Remix, Vue.js, Nuxt.js"],
  ["Architecture", "Strangler fig migrations, micro-frontends, Module Federation, Nx monorepos, design systems"],
  ["Leadership", "Team lead of 5–6, hiring, mentoring, code review, engineering standards"],
  ["AI", "Claude Code and Cursor daily since 2024, GitHub Copilot, custom agent skills"],
  ["Delivery", "Docker, Kubernetes, Helm, AWS, Jenkins, Bamboo, GitLab CI/CD, GitHub Actions, Azure DevOps"],
  ["Databases", "PostgreSQL, Oracle"],
  ["Testing", "JUnit, Jasmine, Jest, Vitest, React Testing Library, Playwright, Cypress, SonarQube"],
  ["State", "NgRx, NGXS, Angular Signals, Redux, Zustand, React Query, MobX, Vuex, Pinia"],
  ["UI", "Angular Material, PrimeNG, DevExpress, Tailwind CSS, shadcn/ui, MUI, Bootstrap, SCSS"],
];

export const jobsWith = (skill) => jobs.filter((job) => job.stack.includes(skill));

export const resumeLink = (skill) => `/resume?stack=${encodeURIComponent(skill)}`;

export const CV_FILE = `${process.env.PUBLIC_URL}/Sebahattin_Ozdemir_CV.pdf`;
