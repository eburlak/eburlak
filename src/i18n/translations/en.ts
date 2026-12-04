const en = {
  common: {
    at: 'at',
  },
  nav: {
    about: 'About',
    stack: 'Stack',
    experience: 'Experience',
    packages: 'Packages',
    cv: 'CV',
    cvDownload: 'Download CV as PDF',
  },
  section: {
    about: 'About',
    connect: 'Connect',
    stack: 'Stack',
    experience: 'Experience',
    packages: 'Packages',
    education: 'Education',
  },
  profile: {
    name: 'Evgeniy Burlak',
    firstName: 'Evgeniy',
    lastName: 'Burlak',
    location: 'Russia · remote only, UTC+3',
    jobTitle: 'Senior Frontend Developer',
    availability: 'Open to new opportunities',
    verified: 'verified',
    about: [
      'Senior Frontend Developer with {years, plural, one {# year} other {# years}} in commercial development: React and TypeScript, plus Node.js services and bots. Since 2022 doing product work at edna, a SaaS company in digital communications.',
      'Author of open source TypeScript libraries on npm - no dependencies, no framework lock-in. The main one is my own charting library, maintained since 2018: combined, radar, pie, doughnut and funnel charts on a shared rendering core. Also input masks, toast notifications and tooltips.',
      'At edna I was the sole frontend developer on a new product and built its entire frontend from scratch. On the main product, a contact-centre platform, I moved around 80% of an eight-year-old codebase to function components and styled-components without pausing feature work, built the mobile version from scratch and optimised performance: bundle size, rendering, list virtualisation.',
      'On Node.js - WhatsApp and VK Max bots exchanging messages through Apache Pulsar queues. I reverse-engineered the WebSocket protocol of the VK Max web client and wrote my own connection, through which the messenger is integrated into the product.',
      'A separate specialty is data visualisation: four years on exchange charts and technical-analysis tooling.',
      'I develop the shared component library used by other teams, review code, run technical interviews and mentor developers. I use AI agents (Claude Code, Codex) daily for refactoring, testing and prototyping interfaces.',
      'I maintain <nextStarter>my own Next.js starter</nextStarter> for new projects. Together with AI agents I built my own RAG service implementation on a local Ollama with queued document indexing and streamed responses. My job-search bot uses Ollama to assess vacancies and draft cover letters from verified facts.',
      'I am actively learning backend development on Node.js (NestJS, PostgreSQL, Docker) to grow into a fullstack developer.',
    ],
  },
  stack: {
    languages: 'Languages',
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
      points: [
        'On a new product, a SaaS for monitoring and analysing how managers and salespeople talk to customers, I designed and built the whole product frontend from scratch - the only frontend developer in a team of three.',
        'Messaging channels (WhatsApp, Telegram, VK Max), conversation history, supervisor monitoring, and access control across three roles.',
        'User-account bots for WhatsApp and VK Max on Node.js, exchanging messages through Apache Pulsar queues.',
        'Talked to the backend over REST and WebSocket.',
        'Reverse-engineered the VK Max web client: intercepted and analysed its WebSocket traffic, worked out the messaging protocol, built a prototype and then my own connector that integrated VK Max into the product.',
        'Reverse-engineered a third-party WhatsApp library to work out how it operates under the hood and which gateways it relies on.',
        'On the main product, a contact-centre platform, I moved around 80% of an eight-year-old codebase from class to function components and from SCSS to styled-components, without pausing product work.',
        'Built the mobile version of the interface from scratch on my own and took part in the full interface redesign.',
        'Optimised performance: chunks and bundle size, rendering, list virtualisation.',
        'Helped introduce testing, the project had none and now every new piece of code is covered with Jest and @testing-library/react.',
        'I put together screen designs for main product features with AI agents (a prototype from the spec on design-system tokens, then the layout moved into Figma).',
        'I configure AI agents with project rules, custom skills and MCP servers. I automated merging dependency vulnerability reports in the wiki.',
        'I explored approaches for a customer chat assistant and built a RAG prototype with an AI agent in Node.js and TypeScript using bge-m3 embeddings, PostgreSQL with pgvector and DeepSeek responses. I tested document upload and grounded answers, and assessed prompt injection risks and the limits of PDF text extraction.',
        'I take part in estimation and grooming, work through requirements with the analyst and the team before a task enters the sprint, shape the spec from the frontend side and write spikes where the implementation is not obvious.',
        'I develop the internal component library used by frontend developers from other teams, ran around 10 technical interviews and mentored a colleague from junior to middle.',
      ],
    },
    sobix: {
      title: 'Frontend Developer',
      points: [
        'Interfaces for a forex exchange and a crypto wallet.',
        'In-house exchange charting package covering various chart types, with technical-analysis tools and indicators.',
        'Desktop builds on Electron for macOS, Windows and Linux, and an Android build on Cordova.',
      ],
    },
    bestartdesign: {
      title: 'Web Developer',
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
    updated: 'updated',
    demo: 'Demo',
    source: 'Source',
    empty: 'n/a',
    burlak:
      'My main personal project, maintained since 2018. A TypeScript charting library written from scratch, with no graphics libraries among its dependencies.\nCombined, radar, pie, doughnut and funnel charts - on a shared rendering core with one settings system.\nUtilities in the package for HTTP requests, dates, cookies, an event emitter, DOM and URL.',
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
  consent: {
    label: 'Data processing',
    message:
      'This site counts visits with Yandex.Metrica. It collects your IP address, browser details and cookies - under Russian law that counts as personal data. Nothing is loaded until you answer.',
    policy: 'Read the policy',
    accept: 'Accept',
    deny: 'Necessary only',
    settings: 'Cookie settings',
  },
  privacy: {
    link: 'Data policy',
    title: 'Personal data processing policy',
    description: 'What this site collects, what for, and how to opt out.',
    updated: 'Revision of {date, date, long}',
    operator: {
      title: 'Operator',
      items: [
        'The data operator is Evgeniy Burlak, a private individual and the owner of {site}.',
        'Questions about processing, withdrawal of consent and erasure requests go to {email}.',
      ],
    },
    data: {
      title: 'What is processed',
      note: 'The site never asks for your name, phone or email: there are no forms and no sign-up. Only what the browser sends on its own is processed.',
      items: [
        'IP address and the region derived from it.',
        'Browser and device details: user agent, operating system version, screen resolution, language.',
        'Referrer, pages viewed, time spent on them and clicks on links.',
        'Cookie identifiers that tie visits from one browser into a session.',
      ],
    },
    purposes: {
      title: 'Purposes and legal basis',
      items: [
        'Traffic analytics - to see which sections get read and from which devices. Basis: your consent under clause 1 part 1 article 6 of Federal Law 152-FZ, given in the banner and revocable at any time.',
        'Running the site itself - remembering the chosen language, the colour theme and your answer about consent. Without them the site cannot honour your own choice; they are not used for profiling.',
      ],
      note: 'The data is not used for advertising, is not sold, and goes to nobody beyond the recipients listed below.',
    },
    cookies: {
      title: 'Cookies',
      note: 'Analytics cookies are set only after consent: until the banner is answered the counter is not loaded at all. You can withdraw consent at any time with the button below; after a refusal the Metrica cookies are deleted.',
      action: 'Cookie settings',
      columns: {
        name: 'Cookie',
        purpose: 'Purpose',
        lifetime: 'Lifetime',
        group: 'Category',
      },
      rows: [
        {
          name: 'locale',
          purpose: 'Chosen interface language',
          lifetime: '1 year',
          group: 'Necessary',
        },
        {
          name: 'theme',
          purpose: 'Chosen colour theme',
          lifetime: '1 year',
          group: 'Necessary',
        },
        {
          name: 'consent',
          purpose: 'Your answer to the consent request',
          lifetime: '6 months',
          group: 'Necessary',
        },
        {
          name: '_ym_uid, _ym_d',
          purpose: 'Visitor identifier and first visit date, Yandex.Metrica',
          lifetime: '1 year',
          group: 'Analytics',
        },
        {
          name: 'other _ym_*',
          purpose: 'Service cookies of Yandex.Metrica',
          lifetime: 'session to 1 year',
          group: 'Analytics',
        },
      ],
    },
    sharing: {
      title: 'Who receives the data',
      items: [
        'Yandex LLC, Russia - the Yandex.Metrica service, processing data on the operator behalf. Its servers are located in Russia.',
        'npm, Inc., USA - when you open the Packages section, your browser itself calls registry.npmjs.org and api.npmjs.org for versions and download counts; your IP address and user agent travel with those requests.',
        'Vercel Inc., USA - hosting. Server logs record the IP address, request time and page address.',
      ],
      note: 'Transfers to npm, Inc. and Vercel Inc. are cross-border: both companies sit outside Russia.',
      yandexPolicy: 'Yandex policy on data',
      optOut: 'Opt out of Yandex.Metrica',
    },
    retention: {
      title: 'Retention',
      items: [
        'Cookies live in your browser for as long as the table above says, and disappear sooner if you clear site data.',
        'Statistics inside Yandex.Metrica are kept by the service under its own rules.',
        'Server logs are kept by the hosting provider for the period it sets.',
      ],
    },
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
