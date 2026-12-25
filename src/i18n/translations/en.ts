const en = {
  common: {
    at: 'at',
  },
  nav: {
    about: 'About',
    stack: 'Stack',
    experience: 'Experience',
    packages: 'Packages',
    projects: 'Projects',
    cv: 'CV',
    cvDownload: 'Download CV as PDF',
  },
  section: {
    about: 'About',
    connect: 'Connect',
    stack: 'Stack',
    experience: 'Experience',
    packages: 'Packages',
    projects: 'Projects',
    education: 'Education',
  },
  profile: {
    name: 'Evgeniy Burlak',
    firstName: 'Evgeniy',
    lastName: 'Burlak',
    location: 'Russia · remote · hybrid: Simferopol, Moscow · UTC+3',
    jobTitle: 'Senior Frontend Developer',
    availability: 'Open to new opportunities',
    verified: 'verified',
    about: [
      'Senior Frontend Developer with {years, plural, one {# year} other {# years}} in commercial software development. My main stack is JavaScript/TypeScript, React and Redux, plus backend work in Node.js.',
    ],
    competencies: [
      'I take tasks from business requirements to release: I refine specs with the analyst, test decisions on a prototype and review code.',
      'I build products from scratch and evolve large codebases: refactoring without pausing feature work, tests, performance.',
      'I develop a component library used by several products.',
      'I build high-load real-time data interfaces and visualisations: WebSocket, dashboards, exchange charts.',
      'In Node.js I write userbots for messengers and work with message queues (Apache Pulsar).',
      'I run technical interviews and mentor developers.',
      'I work with AI agents tailored to the project through rules, skills and MCP.',
    ],
  },
  projects: {
    items: [
      'With AI agents, I built a RAG service on Ollama: vector search over uploaded documents, a REST API for document queries and answers based on the matching passages.',
      'My job-search bot aggregates vacancies from more than 10 job boards, uses a local LLM on Ollama to rate how well each matches my resume, writes cover letters and sends notifications to Telegram and email.',
      'I maintain <nextStarter>my own Next.js starter</nextStarter> as the starting point for new projects.',
    ],
  },
  stack: {
    languages: 'Languages',
    backend: 'Backend',
    frontend: 'Frontend',
    testing: 'Testing',
    build: 'Build and infrastructure',
    crossPlatform: 'Cross-platform',
    tools: 'Tools',
    ai: 'AI tools',
  },
  experience: {
    present: 'Present',
    remote: 'Remote',
    edna: {
      title: 'Senior Frontend Developer',
      product: 'B2B chat platform - an omnichannel contact centre, a SaaS for monitoring sales conversations.',
      points: [
        'Our team of three built an MVP of a sales conversation monitoring product in two months. As the sole frontend developer, I designed and built the interface from scratch.',
        'Split the interface and access into three roles: manager, supervisor and administrator. Let managers connect WhatsApp, Telegram and VK Max and supervisors review their conversation history.',
        'Added VK Max support by reverse-engineering the web client WebSocket protocol and building a custom connector. Built Node.js userbots for WhatsApp and VK Max. Services in the product exchange messages through Apache Pulsar.',
        'Wrote end-to-end tests with Playwright: regressions are caught before release and the product became more stable.',
        'Built the mobile version of the contact-centre platform from scratch and contributed to the interface redesign.',
        'Developed the contact centre’s LLM-powered assistant: agents get conversation summaries and suggested replies. Built the interface for configuring models and assigning assistants to individual agents.',
        'Built the interface for snoozing conversations. Agents can add a note and set a timer for the conversation to return to the queue.',
        'Built the multilingual customer satisfaction survey builder, including question editing and previews.',
        'Built the spell-check integration with the Litera5 API so agents can review errors and suggested corrections before sending a message.',
        'Developed channel setup for the omnichannel contact centre, including web chat, in-app chat and various messenger channels, and let agents merge chats from different channels into a single client.',
        'Built the report export interface for supervisors across various contact-centre metrics.',
        'Migrated around 70% of the contact-centre codebase from class to function components and from SCSS to styled-components without pausing feature development: new features ship faster, new people onboard more easily, and upgrades of React and other libraries became possible.',
        'Virtualised conversation history: better app performance on chats with 1,000+ messages, since only visible messages are rendered.',
        'Helped introduce Jest and React Testing Library tests; code coverage reached 80%, which meant fewer regressions, less manual testing and safe refactoring.',
        'Developed an internal component library for four edna products: extended component APIs, added new components and reviewed changes from other teams. Teams build screens faster, and products share one style and one development standard. Interviewed and hired three people. Mentored a developer from junior to mid-level.',
        'I put together screen designs for main product features with AI agents (a prototype from the spec on design-system tokens, then the layout moved into Figma).',
        'Sped up my development with AI agents: tasks that took about two days took roughly two hours. Automated merging dependency vulnerability reports.',
        'I explored approaches for a customer chat assistant and built a RAG prototype with an AI agent in Node.js and TypeScript using bge-m3 embeddings, PostgreSQL with pgvector and DeepSeek responses. I tested document upload and grounded answers, and assessed prompt injection risks and the limits of PDF text extraction.',
        'I take part in estimation and grooming, work through requirements with the analyst and the team before a task enters the sprint, shape the spec from the frontend side and write spikes where the implementation is not obvious.',
      ],
    },
    sobix: {
      title: 'Frontend Developer',
      product: 'Outsourced fintech products: a forex exchange and a crypto wallet.',
      points: [
        'Interfaces for a forex exchange and a crypto wallet.',
        'In-house exchange charting package covering various chart types with real-time updates over WebSocket, with technical-analysis tools and indicators.',
        'Desktop builds on Electron for macOS, Windows and Linux, and an Android build on Cordova.',
      ],
    },
    bestartdesign: {
      title: 'Web Developer',
      product: 'Custom web development studio.',
      points: [
        'WordPress sites built full-stack, from markup to the server side.',
        'Frontend integration into Yii2 projects.',
        'For a few months combined development with a project manager role, working with clients and setting tasks for the team.',
      ],
    },
  },
  education: {
    sevgu: {
      school: 'Sevastopol State University',
      degree: "Bachelor's, Information Systems and Technologies",
    },
  },
  packages: {
    note: 'Every package is built from TypeScript to native JavaScript, with no dependencies and no framework attached.',
    reading: 'reading registry',
    live: 'npm live',
    cached: 'cached',
    reload: 'Reload package data from npm',
    weekly: 'weekly',
    daily: 'installs by day',
    chart: 'Installs by day over the last week',
    updated: 'updated',
    demo: 'Demo',
    source: 'Source',
    copy: 'Copy {command}',
    copied: 'Copied',
    empty: 'n/a',
    burlak:
      'My main personal project, maintained since 2018. My own dependency-free TypeScript package of utilities and charts that I carry from project to project. Written from scratch.\nCombined, radar, pie, doughnut and funnel charts - on a shared rendering core with one settings system.\nUtilities in the package for HTTP requests, dates, cookies, an event emitter, DOM and URL.',
    maskit:
      'Input masks, declarative mask syntax, wiring through data attributes, lifecycle callbacks and cyrillic support.',
    notificit:
      'Notifications, configurable animations, close modes, a global loading indicator and class-name customisation.',
    '@eburlak/tooltip':
      'Tooltips, one shared element gliding between anchors, wiring through data attributes, themes and accessibility out of the box.',
  },
  notFound: {
    status: 'Page not found',
    message:
      'The page you are looking for has been moved, renamed, or never existed in the first place.',
    home: 'Back to home',
  },
  footer: {
    uptime: 'uptime',
    fps: 'fps',
    viewport: 'viewport',
  },
  locale: {
    switch: 'Switch to {locale}',
    ru: 'Russian',
    en: 'English',
  },
  theme: {
    switch: 'Switch to {theme} theme',
    light: 'light',
    dark: 'dark',
  },
};

export default en;
