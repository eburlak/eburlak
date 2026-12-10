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
    location: 'Russia · remote · hybrid: Simferopol, Moscow · UTC+3',
    jobTitle: 'Senior Frontend Developer',
    availability: 'Open to new opportunities',
    verified: 'verified',
    about: [
      'Senior Frontend Developer with {years, plural, one {# year} other {# years}} in commercial software development. My main stack is React and TypeScript. I also have backend experience: I build services and bots with Node.js.',
      'At edna I built the frontend for a SaaS product for monitoring sales conversations. On the contact-centre platform I developed tools for agents, including suggested replies, conversation summaries and snoozing.',
      'I specialise in customer-facing chat and omnichannel contact centres: agent workspaces and messaging integrations. My data visualisation work includes trading charts and technical analysis tools. I have maintained my own TypeScript charting library since 2018.',
      'Developed an internal component library used by multiple edna teams. Interviewed and hired three people. Mentored a developer from junior to mid-level.',
      'With AI agents, I built a RAG service on Ollama: vector search over uploaded documents and answers based on the matching passages. My job-search bot aggregates vacancies from more than 10 job boards, uses an LLM to rate how well each matches my resume, writes cover letters and sends notifications to Telegram and email. I use <nextStarter>my Next.js starter</nextStarter> as the starting point for new projects.',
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
        'Our team of three built an MVP of a sales conversation monitoring product in two months. As the sole frontend developer, I designed and built the interface from scratch.',
        'Split the interface and access into three roles: manager, supervisor and administrator. Let managers connect WhatsApp, Telegram and VK Max and supervisors review their conversation history.',
        'Added VK Max support by reverse-engineering the web client WebSocket protocol and building a custom connector. Built Node.js userbots for WhatsApp and VK Max, using Apache Pulsar to exchange messages.',
        'Built the mobile version of the contact-centre platform from scratch and contributed to the interface redesign.',
        'Developed the contact centre’s LLM-powered assistant. Agents can summarise conversations and insert suggested replies into drafts. Built the interface for configuring models and assigning assistants to individual agents.',
        'Built the interface for snoozing conversations. Agents can add a note and set a timer for the conversation to return to the queue.',
        'Developed the multilingual customer satisfaction survey builder, including question editing and previews. Improved survey reporting.',
        'Improved the Litera5 spell-check integration so agents can review errors and suggested corrections before sending a message.',
        'Developed channel setup for the omnichannel contact centre, including web chat, in-app chat, Facebook and Instagram.',
        'Migrated around 70% of the contact-centre codebase from class to function components and from SCSS to styled-components without pausing feature development.',
        'Virtualised conversation history, using same-height placeholders for offscreen messages where possible.',
        'Helped introduce Jest and React Testing Library tests; code coverage reached 80%.',
        'Developed an internal component library used by multiple edna teams. Interviewed and hired three people. Mentored a developer from junior to mid-level.',
        'I put together screen designs for main product features with AI agents (a prototype from the spec on design-system tokens, then the layout moved into Figma).',
        'Sped up my development with AI agents: tasks that took about two days took roughly two hours. Automated merging dependency vulnerability reports.',
        'I explored approaches for a customer chat assistant and built a RAG prototype with an AI agent in Node.js and TypeScript using bge-m3 embeddings, PostgreSQL with pgvector and DeepSeek responses. I tested document upload and grounded answers, and assessed prompt injection risks and the limits of PDF text extraction.',
        'I take part in estimation and grooming, work through requirements with the analyst and the team before a task enters the sprint, shape the spec from the frontend side and write spikes where the implementation is not obvious.',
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
