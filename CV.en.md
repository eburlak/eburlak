# Evgeniy Burlak

**Senior Frontend Developer (React, TypeScript, Node.js)**
Russia · remote only, UTC+3

- phone: +7 978 810-67-42
- email: [eugeneburlak@yandex.ru](mailto:eugeneburlak@yandex.ru)
- [website](https://eburlak.vercel.app) · [github](https://github.com/eburlak) · [npm](https://www.npmjs.com/~eburlak) · [codepen](https://codepen.io/eburlak) · [linkedin](https://www.linkedin.com/in/evgeniy-burlak-5216b4125) · [telegram](https://t.me/eburlak)

---

## Summary

Senior Frontend Developer with 12 years in commercial development: React and TypeScript, plus Node.js services and bots. Since 2022 doing product work at edna, a SaaS company in digital communications.

Author of open source TypeScript libraries on npm - no dependencies, no framework lock-in. The main one is my own charting library, maintained since 2018: combined, radar, pie, doughnut and funnel charts on a shared rendering core. Also input masks, toast notifications and tooltips.

At edna I was the sole frontend developer on a new product and built its entire frontend from scratch. On the main product, a contact-centre platform, I moved around 80% of an eight-year-old codebase to function components and styled-components without pausing feature work, built the mobile version from scratch and optimised performance: bundle size, rendering, list virtualisation.

On Node.js - WhatsApp and VK Max bots exchanging messages through Apache Pulsar queues. I reverse-engineered the WebSocket protocol of the VK Max web client and wrote my own connection, through which the messenger is integrated into the product.

A separate specialty is data visualisation: four years on exchange charts and technical-analysis tooling.

I develop the shared component library used by other teams, review code, run technical interviews and mentor developers. I use AI agents (Claude Code, Codex) daily for refactoring, testing and prototyping interfaces. At edna I researched and designed a RAG prototype of an AI assistant for the customer chat widget. In personal projects I integrate local models through Ollama.

I am actively learning backend development on Node.js (NestJS, PostgreSQL, Docker) to grow into a fullstack developer.

Looking for a remote, full-time position.

---

## Experience

### edna - Senior Frontend Developer
*March 2022 - present*

Product development in digital communications.
Product team of 20 people, 3 of them frontend developers.

**New product - launched from scratch**
A SaaS for monitoring and analysing how managers and salespeople talk to customers.
A team of three: two backend developers and me as the only frontend developer.

- Designed and built the whole product frontend from scratch
- Implemented messaging channel connections (WhatsApp, Telegram, VK Max), storing
  and browsing conversation history, supervisor monitoring of conversations
- Implemented access control across three roles (manager, supervisor, administrator)
- Built user-account bots for WhatsApp and VK Max on Node.js, exchanging messages
  through Apache Pulsar queues
- Reverse-engineered the VK Max web client: intercepted and analysed its WebSocket traffic,
  worked out the messaging protocol, built a prototype and then my own connector
  that integrated VK Max into the product
- Reverse-engineered a third-party WhatsApp library to work out how it operates
  under the hood and which gateways it relies on
- Talked to the backend over REST and WebSocket

**Main product - evolving and modernising an eight-year-old contact-centre platform**
One of three frontend developers on the team.

- Moved around 80% of the codebase from class to function components and from SCSS
  to styled-components; the migration is ongoing and never pauses product work
- Built the mobile version of the interface from scratch on my own
- Optimised performance: chunks and bundle size, rendering, list virtualisation
- Took part in the full interface redesign, the remaining legacy containers are being rewritten now
- Helped introduce testing - the project had none before,
  now every new piece of code is covered with Jest and @testing-library/react
- Build new features, maintain the legacy part, review code

**Task shaping**

- Estimate tasks and take part in grooming, work through requirements with the analyst
  and the team before a task enters the sprint
- Shape the spec from the frontend side: clarify interface behaviour, states
  and edge cases missing from the original request
- Write spikes for tasks with an unclear implementation, check the approach on a prototype
  and then give an estimate and a work plan

**AI tools in development**

- Configure AI agents for the project with rules, custom skills and MCP servers.
  Use them for refactoring, code review and writing tests, and check every change before integrating it
- Put together screen designs for main product features with AI agents (a prototype from the spec
  on design-system tokens, then the layout moved into Figma)
- Automated merging dependency vulnerability reports with an AI agent.
  A new report is merged into the list kept in the wiki, duplicates are removed, version bumps are collapsed

**RAG prototype for the customer chat widget**

- Compared RAG, model fine-tuning, prompt-only answers and search through MCP. Proposed our own RAG
  and described the architecture, integration scheme and risks
- Designed and built a prototype with an AI agent in Node.js and TypeScript. Documents were split
  into chunks, bge-m3 embeddings stored in PostgreSQL with pgvector, answers generated by DeepSeek
- Tested the whole flow from document upload to answer. On a small document set replaced
  IVFFlat with exact search, assessed prompt injection risks and the limits of PDF text extraction

**Internal component library**
A shared library for several edna products, used by frontend developers from other teams.

- Evolve the API of existing components, added several new ones
- Review changes from developers of other teams

**Hiring and mentoring**

- Ran around 10 technical interviews
- Mentored a colleague who grew from junior to middle and moved to another company product

Stack: TypeScript, JavaScript, React, Redux, Redux Toolkit, styled-components, SCSS,
Jest, @testing-library/react, Node.js, Apache Pulsar

---

### Sobix - Frontend Developer
*May 2018 - March 2022*

Outsourced development of fintech products for clients.
Teams of 1-2 frontend and 1-2 backend developers per product.

- Built interfaces for a forex exchange and a crypto wallet
- Evolved the in-house package for exchange charts of various types, technical-analysis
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

- **Languages:** TypeScript, JavaScript, Node.js
- **Frontend:** React, Redux, Redux Toolkit, Next.js, styled-components, Sass/SCSS, Less
- **Data visualisation:** my own charting library, exchange charts and technical analysis, Canvas
- **Testing:** Jest, @testing-library/react, Playwright
- **Build and infrastructure:** Vite, Webpack, Docker, Git
- **Cross-platform:** Electron, Cordova
- **AI tools:** Claude Code, Codex, MCP, Ollama, RAG prototyping
- **Tools:** Storybook, Figma, Swagger

---

## Personal AI projects

- **My own RAG service implementation** on a local Ollama. Together with AI agents built document upload into knowledge bases,
  queued indexing with progress over WebSocket, streamed answers over SSE and Prometheus metrics
- **Job-search bot** - integrated local models through Ollama to assess vacancies and draft
  cover letters from verified facts
---

## Open source

I maintain [my own Next.js starter](https://github.com/eburlak/nextjs), which I use as the starting point for new projects.

I publish reusable TypeScript libraries, built to native JavaScript, with no
dependencies and no framework lock-in, MIT licence.

**[Charting library](https://www.npmjs.com/package/burlak)** - my main personal project,
maintained since 2018. Written from scratch, with no graphics libraries among its dependencies.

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
