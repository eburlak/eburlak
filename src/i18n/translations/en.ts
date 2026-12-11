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
      'Developed an internal component library for four edna products: teams build screens faster, and products share one style and one development standard. Interviewed and hired three people. Mentored a developer from junior to mid-level.',
    ],
    projects: [
      'With AI agents, I built a RAG service on Ollama: vector search over uploaded documents, a REST API for document queries and answers based on the matching passages.',
      'My job-search bot aggregates vacancies from more than 10 job boards, uses a local LLM on Ollama to rate how well each matches my resume, writes cover letters and sends notifications to Telegram and email.',
      'I use <nextStarter>my Next.js starter</nextStarter> as the starting point for new projects.',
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
      product: 'B2B chat platform - an omnichannel contact centre, a SaaS for monitoring sales conversations.',
      points: [
        'Our team of three built an MVP of a sales conversation monitoring product in two months. As the sole frontend developer, I designed and built the interface from scratch.',
        'Split the interface and access into three roles: manager, supervisor and administrator. Let managers connect WhatsApp, Telegram and VK Max and supervisors review their conversation history.',
        'Added VK Max support by reverse-engineering the web client WebSocket protocol and building a custom connector. Built Node.js userbots for WhatsApp and VK Max, using Apache Pulsar to exchange messages.',
        'Built the mobile version of the contact-centre platform from scratch and contributed to the interface redesign.',
        'Developed the contact centre’s LLM-powered assistant. Agents can summarise conversations and insert suggested replies into drafts. Built the interface for configuring models and assigning assistants to individual agents.',
        'Built the interface for snoozing conversations. Agents can add a note and set a timer for the conversation to return to the queue.',
        'Developed the multilingual customer satisfaction survey builder, including question editing and previews. Improved survey reporting.',
        'Improved the spell-check integration with the Litera5 API so agents can review errors and suggested corrections before sending a message.',
        'Developed channel setup for the omnichannel contact centre, including web chat, in-app chat, Facebook and Instagram.',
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
    updated: 'updated',
    demo: 'Demo',
    source: 'Source',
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
  privacy: {
    link: 'Data policy',
    title: 'Personal data processing policy',
    description: 'What this site processes and why.',
    updated: 'Revision of {date, date, long}',
    operator: {
      title: 'Operator',
      items: [
        'The data operator is Evgeniy Burlak, a private individual and the owner of {site}.',
        'Questions about processing and erasure requests go to {email}.',
      ],
    },
    data: {
      title: 'What is processed',
      note: 'The site never asks for your name, phone or email: there are no forms and no sign-up. Only what the browser sends on its own is processed.',
      items: [
        'IP address.',
        'Browser details sent with every request: user agent and language.',
        'Requested page address and request time.',
      ],
    },
    purposes: {
      title: 'Purposes and legal basis',
      items: [
        'Running the site itself - serving the page and remembering the chosen language and colour theme. Without them the site cannot honour your own choice; they are not used for profiling.',
      ],
      note: 'The data is not used for advertising, is not sold, and goes to nobody beyond the recipients listed below.',
    },
    cookies: {
      title: 'Cookies',
      note: 'The site uses no analytics or advertising cookies and loads no visit counters.',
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
      ],
    },
    sharing: {
      title: 'Who receives the data',
      items: [
        'npm, Inc., USA - when you open the Packages section, your browser itself calls registry.npmjs.org and api.npmjs.org for versions and download counts; your IP address and user agent travel with those requests.',
        'Vercel Inc., USA - hosting. Server logs record the IP address, request time and page address.',
      ],
      note: 'Transfers to npm, Inc. and Vercel Inc. are cross-border: both companies sit outside Russia.',
    },
    retention: {
      title: 'Retention',
      items: [
        'Cookies live in your browser for as long as the table above says, and disappear sooner if you clear site data.',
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
