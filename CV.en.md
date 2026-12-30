# Evgeniy Burlak

**Senior Frontend Developer (React, TypeScript, Node.js)**
Russia · remote · hybrid: Simferopol, Moscow · UTC+3

- phone: +7 978 810-67-42
- email: [eugeneburlak@yandex.ru](mailto:eugeneburlak@yandex.ru)
- [website](https://eburlak.vercel.app) · [github](https://github.com/eburlak) · [npm](https://www.npmjs.com/~eburlak) · [codepen](https://codepen.io/eburlak) · [linkedin](https://www.linkedin.com/in/evgeniy-burlak-5216b4125) · [habr career](https://career.habr.com/ebrlk) · [setka](https://setka.ru/users/9cbcfcd8-efe0-4e19-a512-802d870ca3cf) · [telegram](https://t.me/eburlak)

---

## Summary

Senior Frontend Developer with 12 years in commercial software development. My main stack is JavaScript/TypeScript, React and Redux, plus backend work in Node.js and PHP.

- I take tasks from business requirements to release: I refine specs with the analyst, test decisions on a prototype and review code.
- I build products from scratch and evolve large codebases: refactoring without pausing feature work, tests, performance.
- I developed a component library used by several products.
- I build high-load real-time data interfaces and visualisations: WebSocket, dashboards, exchange charts.
- In Node.js I write userbots for messengers and work with message queues (Apache Pulsar).
- I run technical interviews and mentor developers.
- I work with AI agents tailored to the project through rules, skills and MCP.

Looking for a full-time role, remote or hybrid.

---

## Experience

### edna - Senior Frontend Developer
*March 2022 - December 2026*

B2B chat platform - an omnichannel contact centre, a SaaS for monitoring sales conversations.

**New SaaS product for monitoring sales conversations**
Our team of three built an MVP of a sales conversation monitoring product in two months. As the sole frontend developer, I designed and built the interface from scratch.
- Split the interface and access into three roles: manager, supervisor and administrator.
- Let managers connect WhatsApp, Telegram and VK Max and supervisors review their conversation history.
- Added VK Max support by reverse-engineering the web client WebSocket protocol and building a custom connector.
- Built Node.js userbots for WhatsApp and VK Max.
  Services in the product exchange messages through Apache Pulsar.
- Wrote end-to-end tests with Playwright: regressions are caught before release and the product became more stable.
- Integrated the frontend with the backend over REST and WebSocket.

**Main product - contact-centre platform**

- Built the mobile interface from scratch and contributed to the redesign.
- Developed the contact centre’s LLM-powered assistant: agents get conversation summaries and suggested replies. Built the interface for configuring models and assigning assistants to individual agents.
- Built the interface for snoozing conversations. Agents can add a note and set a timer for the conversation to return to the queue.
- Built the multilingual customer satisfaction survey builder, including question editing and previews.
- Built the spell-check integration with the Litera5 API so agents can review errors and suggested corrections before sending a message.
- Developed channel setup for the omnichannel contact centre, including web chat, in-app chat and various messenger channels, and let agents merge chats from different channels into a single client.
- Built the report export interface for supervisors across various contact-centre metrics.
- Migrated around 70% of the codebase from class to function components and from SCSS
  to styled-components without pausing feature development: new features ship faster, new people onboard more easily, and upgrades of React and other libraries became possible.
- Virtualised conversation history: better app performance on chats with 1,000+ messages, since only visible messages are rendered.
- Helped introduce Jest and React Testing Library tests; code coverage reached 80%, which meant fewer regressions, less manual testing and safe refactoring.
- Built new features, maintained legacy code and reviewed changes.

**Task shaping**

- Estimated tasks and took part in grooming, worked through requirements with the analyst
  and the team before a task entered the sprint
- Shaped the spec from the frontend side: clarified interface behaviour, states
  and edge cases missing from the original request
- Wrote spikes for tasks with an unclear implementation, checked the approach on a prototype
  and then gave an estimate and a work plan

**AI tools in development**

- Configured AI agents for the project with rules, custom skills and MCP servers.
  Used them for refactoring, code review and writing tests, and checked every change before integrating it
- Put together screen designs for main product features with AI agents (a prototype from the spec
  on design-system tokens, then the layout moved into Figma)
- Sped up my development with AI agents: tasks that took about two days took roughly two hours. Automated merging dependency vulnerability reports.

**RAG prototype for the customer chat widget**

- Compared RAG, model fine-tuning, prompt-only answers and search through MCP. Proposed our own RAG
  and described the architecture, integration scheme and risks
- Designed and built a prototype with an AI agent in Node.js and TypeScript. Documents were split
  into chunks, bge-m3 embeddings stored in PostgreSQL with pgvector, answers generated by DeepSeek
- Tested the whole flow from document upload to answer. On a small document set replaced
  IVFFlat with exact search, assessed prompt injection risks and the limits of PDF text extraction

**Internal component library**
A shared library for four edna products, used by frontend developers from other teams. Teams build screens faster, and products share one style and one development standard.

- Evolved the API of existing components, added several new ones
- Reviewed changes from developers of other teams

**Hiring and mentoring**

- Mentored a developer who progressed from junior to mid-level and moved to another product at edna
- Conducted technical interviews and hired three people

Stack: TypeScript, JavaScript, React, Redux, Redux Toolkit, styled-components, SCSS,
Jest, @testing-library/react, Node.js, Apache Pulsar

---

### Sobix - Frontend Developer
*May 2018 - March 2022*

Outsourced development of fintech products for clients: a forex exchange and a crypto wallet.
Teams of 1-2 frontend and 1-2 backend developers per product.

- Built interfaces for a forex exchange and a crypto wallet
- Evolved the in-house package for real-time exchange charts of various types over WebSocket, technical-analysis
  tools and indicators (RSI and others)
- Built desktop apps on Electron for macOS, Windows and Linux,
  and an Android build on Cordova

Stack: JavaScript, React, SCSS, Docker, Electron, Cordova

---

### BestArtDesign - Web Developer
*December 2014 - May 2018*

Custom web development studio.

- Built WordPress sites full-stack, from markup to the server side
- Integrated the frontend into Yii2 projects
- For a few months combined development with a project manager role, working
  with clients and setting tasks for the team

Stack: JavaScript, Vue, jQuery, HTML, CSS, LESS, PHP, MySQL, WordPress

---

## Skills

- **Languages:** TypeScript, JavaScript
- **Frontend:** React, Redux, Redux Toolkit, Next.js, styled-components, Sass/SCSS, Less
- **Backend:** Node.js, NestJS, Express, PostgreSQL, MySQL, Redis, Apache Pulsar
- **Data visualisation:** my own charting library, exchange charts and technical analysis, Canvas
- **Testing:** Jest, @testing-library/react, Playwright
- **Build and infrastructure:** Vite, Webpack, Docker, Nginx
- **Cross-platform:** Electron, Cordova
- **AI tools:** Claude Code, Codex, MCP, Ollama, RAG prototyping
- **Tools:** Git, Storybook, Figma, Swagger

---

## Personal projects

- **Document Q&A service.** With AI agents, I built a RAG service on Ollama: vector search over uploaded documents, a REST API for document queries and answers based on the matching passages.
- **Job-search bot.** Aggregates vacancies from more than 10 job boards, uses a local LLM on Ollama to rate how well each matches my resume, writes cover letters and sends notifications to Telegram and email.
- I maintain [my own Next.js starter](https://github.com/eburlak/nextjs) as the starting point for new projects.

---

## Open source

I publish reusable TypeScript libraries, built to native JavaScript, with no
dependencies and no framework lock-in, MIT licence.

**[burlak](https://www.npmjs.com/package/burlak)** - my main personal project, maintained since 2018.
My own dependency-free package of utilities and charts that I carry from project to project. Written from scratch.

- Combined, radar, pie, doughnut and funnel charts
- A shared rendering core and one settings system for all chart types
- The package also ships utilities for HTTP requests, dates, cookies,
  an event emitter, DOM and URL

**[maskit](https://www.npmjs.com/package/maskit)** - input masks, declarative mask
syntax, wiring through data attributes, lifecycle callbacks, cyrillic support

**[notificit](https://www.npmjs.com/package/notificit)** - toast notifications, configurable
animations, close modes, a global loading indicator, class-name customisation

**[@eburlak/tooltip](https://www.npmjs.com/package/@eburlak/tooltip)** - tooltips, one
shared element gliding between anchors, wiring through data attributes, themes
and accessibility out of the box

On [GitHub](https://github.com/eburlak) - 30 repositories of my own, mostly
small reusable libraries and utilities.

---

## Education

Sevastopol State University - Bachelor's, Information Systems and Technologies, 2010-2015

## Languages

Russian - native · English - B2

---
