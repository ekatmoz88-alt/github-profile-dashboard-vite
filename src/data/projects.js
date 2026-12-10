const owner = 'ekatmoz88-alt';

const artifact = (type, label, url) => ({ type, label, url });

export const projects = [
  {
    id: 'api-docs',
    title: { ru: 'API Documentation & Quality Gates', en: 'API Documentation & Quality Gates' },
    problem: {
      ru: 'API-контракты и документация должны оставаться согласованными и проверяемыми.',
      en: 'API contracts and documentation must remain consistent and verifiable.',
    },
    solution: {
      ru: 'Двуязычный набор REST и legacy SOAP материалов с машиночитаемыми OpenAPI-контрактами и автоматическими проверками.',
      en: 'A bilingual REST and legacy SOAP documentation set with machine-readable OpenAPI contracts and automated checks.',
    },
    artifacts: [
      artifact('api', 'OpenAPI 3.1 contract', `https://github.com/${owner}/api-docs-portfolio-v2/blob/main/openapi.yaml`),
      artifact('api', 'Redocly configuration', `https://github.com/${owner}/api-docs-portfolio-v2/blob/main/redocly.yaml`),
      artifact('checks', 'Spectral ruleset', `https://github.com/${owner}/api-docs-portfolio-v2/blob/main/.spectral.yaml`),
      artifact('checks', 'GitHub Actions CI', `https://github.com/${owner}/api-docs-portfolio-v2/blob/main/.github/workflows/ci.yml`),
      artifact('api', 'Supabase functions and PostgreSQL RLS documentation', `https://github.com/${owner}/api-docs-portfolio-v2/tree/main/supabase`),
    ],
    stack: ['OpenAPI 3.1', 'REST', 'SOAP/WSDL', 'Supabase', 'PostgreSQL RLS', 'Redocly', 'Spectral', 'GitHub Actions', 'EN/RU'],
    repoUrl: `https://github.com/${owner}/api-docs-portfolio-v2`,
    demoUrl: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
    category: ['api', 'checks'],
  },
  {
    id: 'territory',
    title: { ru: 'Комплекс обработки документов', en: 'Document Processing System' },
    problem: {
      ru: 'Нужно описать сложную систему с несколькими контурами и не смешать требования с подтверждённой реализацией.',
      en: 'A multi-contour system needs clear documentation that separates requirements from verified implementation.',
    },
    solution: {
      ru: 'Пять архитектурных представлений: As-Specified, Logical Architecture, As-Built, Verification и Data Model; анализ PostgreSQL и SQLite.',
      en: 'Five architecture views: As-Specified, Logical Architecture, As-Built, Verification and Data Model. The reconstructed PostgreSQL logical model contains 24 application tables; SQLite analysis and governance limitations are documented separately.',
    },
    artifacts: [
      artifact('architecture', 'System context and boundaries', `https://github.com/${owner}/territory-descriptor-unified/blob/main/architecture/context-and-boundaries.md`),
      artifact('architecture', 'Component maps', `https://github.com/${owner}/territory-descriptor-unified/blob/main/architecture/component-maps.md`),
      artifact('architecture', 'As-Built architecture review', `https://github.com/${owner}/territory-descriptor-unified/blob/main/as-built/docs/architecture.md`),
      artifact('database', 'Reconstructed ER model — 24 tables', `https://github.com/${owner}/territory-descriptor-unified/blob/main/data-model/reconstructed-erd.md`),
      artifact('checks', 'Verification matrix', `https://github.com/${owner}/territory-descriptor-unified/blob/main/verification/verification-matrix.md`),
      artifact('checks', 'Governance and evidence limitations', `https://github.com/${owner}/territory-descriptor-unified/blob/main/README.md`),
      artifact('database', 'Data model and migrations', `https://github.com/${owner}/territory-descriptor-unified/tree/main/data-model/db`),
    ],
    stack: ['System Analysis', 'C4 / Mermaid', 'PostgreSQL', 'SQLite', 'Data Model', 'Verification'],
    repoUrl: `https://github.com/${owner}/territory-descriptor-unified`,
    demoUrl: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
    category: ['architecture', 'database', 'checks'],
  },
  {
    id: 'global11',
    title: { ru: 'Global11 — DWH и OLAP', en: 'Global11 — DWH & OLAP' },
    problem: {
      ru: 'Сложная Oracle-модель требует понятного словаря данных и описания аналитических структур.',
      en: 'A complex Oracle model needs a usable data dictionary and clear analytical model documentation.',
    },
    solution: {
      ru: 'Документирование Oracle 11g, DWH/OLAP-моделей, метаданных Oracle DMRS и размерных моделей.',
      en: 'Documentation of Oracle 11g, DWH/OLAP models, Oracle DMRS metadata and dimensional models.',
    },
    artifacts: [
      artifact('database', 'Global11 data dictionary', `https://github.com/${owner}/global11-demo-data-platform/tree/main/docs/data-dictionary`),
      artifact('database', 'DMRS domain catalogue', `https://github.com/${owner}/global11-demo-data-platform/blob/main/docs/data-dictionary/dmrs-domains.md`),
      artifact('database', 'Data Modeler design', `https://github.com/${owner}/global11-demo-data-platform/blob/main/docs/GLOBAL11-DATA-MODELER-DESIGN.md`),
      artifact('database', 'SQL scripts', `https://github.com/${owner}/global11-demo-data-platform/tree/main/sql`),
    ],
    stack: ['Oracle 11g', 'DWH', 'OLAP', 'Oracle DMRS', 'Data Dictionary', 'CTAS'],
    repoUrl: `https://github.com/${owner}/global11-demo-data-platform`,
    demoUrl: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/',
    category: ['database'],
  },
  {
    id: 'fintech',
    title: { ru: 'Fintech Documentation & Safety', en: 'Fintech Documentation & Safety' },
    problem: {
      ru: 'Операционные сценарии должны учитывать чувствительные данные, угрозы и пользовательские ошибки.',
      en: 'Operational workflows must account for sensitive data, threats and user errors.',
    },
    solution: {
      ru: 'Обезличенный демонстрационный комплект: классификация PII, меры против утечек, матрица угроз и UX-потоки L1/L2.',
      en: 'An anonymized sample documentation set: PII classification, leakage safeguards, threat matrix and L1/L2 UX flows.',
    },
    artifacts: [
      artifact('checks', 'Project documentation', `https://github.com/${owner}/fintech-docs-demo/tree/main/docs`),
      artifact('architecture', 'KYC flow diagram', `https://github.com/${owner}/fintech-docs-demo/blob/main/diagrams/flow-kyc-onramp.txt`),
      artifact('architecture', 'Operational flow', `https://github.com/${owner}/fintech-docs-demo/blob/main/flows/04-crypto-onramp.md`),
    ],
    stack: ['PII Classification', 'Threat Matrix', 'UX Flows', 'Data Protection', 'Documentation QA'],
    repoUrl: `https://github.com/${owner}/fintech-docs-demo`,
    demoUrl: 'https://ekatmoz88-alt.github.io/fintech-docs-demo/',
    category: ['checks', 'architecture'],
  },
  {
    id: 'architecture-cases',
    title: { ru: 'Architecture Case Studies', en: 'Architecture Case Studies' },
    problem: {
      ru: 'Архитектуру существующих систем нужно восстановить по исходному коду и проверяемым материалам.',
      en: 'Existing system architecture must be reconstructed from source code and verifiable materials.',
    },
    solution: {
      ru: 'Анонимизированные разборы с C4, UML Sequence и BPMN 2.0; выводы ограничены доступными доказательствами.',
      en: 'Anonymized case studies using C4, UML Sequence and BPMN 2.0; conclusions stay within available evidence.',
    },
    artifacts: [
      artifact('architecture', 'Architecture case studies page', 'https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/architecture-case-studies.html'),
      artifact('architecture', 'RUDP architecture study', `https://github.com/${owner}/rudp-architecture-showcase`),
      artifact('architecture', 'Embedded TLS architecture study', `https://github.com/${owner}/embedded-tls-architecture-showcase`),
      artifact('architecture', 'Routing engine architecture study', `https://github.com/${owner}/routing-engine-architecture-showcase`),
    ],
    stack: ['C / C++', 'C#', 'C4', 'UML Sequence', 'BPMN 2.0', 'Reverse Engineering'],
    repoUrl: `https://github.com/${owner}/github-profile-dashboard-vite`,
    demoUrl: 'https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/architecture-case-studies.html',
    category: ['architecture'],
  },
  {
    id: 'technical-writing',
    title: { ru: 'Developer Documentation Portfolio', en: 'Developer Documentation Portfolio' },
    problem: {
      ru: 'Разработчикам нужны понятные контракты, webhooks, обработка ошибок и единый процесс публикации документации.',
      en: 'Developers need clear contracts, webhooks, error handling and a consistent documentation workflow.',
    },
    solution: {
      ru: 'Двуязычные примеры Developer Docs и Docs-as-Code с REST API, webhooks и error handling.',
      en: 'Bilingual Developer Docs and Docs-as-Code examples covering REST APIs, webhooks and error handling.',
    },
    artifacts: [
      artifact('api', 'OpenAPI example', `https://github.com/${owner}/technical-writing-portfolio/blob/main/openapi/openapi.yaml`),
      artifact('api', 'Webhooks guide', `https://github.com/${owner}/technical-writing-portfolio/blob/main/docs/webhooks.md`),
      artifact('api', 'Error handling guide', `https://github.com/${owner}/technical-writing-portfolio/blob/main/docs/error-handling.md`),
      artifact('checks', 'Documentation workflow', `https://github.com/${owner}/technical-writing-portfolio/blob/main/docs/documentation-workflow.md`),
    ],
    stack: ['Developer Docs', 'REST', 'Webhooks', 'Error Handling', 'Docs-as-Code', 'EN/RU'],
    repoUrl: `https://github.com/${owner}/technical-writing-portfolio`,
    demoUrl: 'https://ekatmoz88-alt.github.io/technical-writing-portfolio/',
    category: ['api', 'checks'],
  },
  {
    id: 'c4-editor',
    title: { ru: 'QuietGridLabs C4 Editor', en: 'QuietGridLabs C4 Editor' },
    problem: {
      ru: 'Архитектурные схемы и описания компонентов сложно поддерживать в согласованном виде.',
      en: 'Architecture diagrams and component descriptions are difficult to keep consistent.',
    },
    solution: {
      ru: 'Интерактивный редактор C4-диаграмм с визуальным моделированием и документацией элементов.',
      en: 'An interactive C4 diagram editor with visual modeling and element-level documentation.',
    },
    artifacts: [
      artifact('architecture', 'Project profile and capabilities', `https://github.com/${owner}/quietgridlabs-c4-editor/blob/main/docs/portfolio/project-profile.md`),
      artifact('architecture', 'Architecture overview', `https://github.com/${owner}/quietgridlabs-c4-editor/blob/main/docs/architecture/overview.md`),
      artifact('checks', 'CI workflow', `https://github.com/${owner}/quietgridlabs-c4-editor/tree/main/.github/workflows`),
    ],
    stack: ['React', 'React Flow', 'C4', 'ER Models', 'JSON Import/Export', 'PlantUML'],
    repoUrl: `https://github.com/${owner}/quietgridlabs-c4-editor`,
    demoUrl: 'https://ekatmoz88-alt.github.io/quietgridlabs-c4-editor/',
    category: ['architecture'],
  },
  {
    id: 'agentic-ai-workbench',
    title: { ru: 'Agentic AI Workbench', en: 'Agentic AI Workbench' },
    problem: {
      ru: 'Работу ИИ-агентов нужно разделить на понятные этапы и проверять результат каждого этапа.',
      en: 'AI-agent work needs clear stages and verifiable outputs at each stage.',
    },
    solution: {
      ru: 'Рабочий прототип с пятью специализированными агентами: Analyst, Architect, Developer, Technical Writer и QA. Поддерживаются demo-режим, локальная Ollama и удалённый LLM API.',
      en: 'An implemented prototype with five specialized agents: Analyst, Architect, Developer, Technical Writer and QA. Supports demo mode, local Ollama and a remote LLM API.',
    },
    artifacts: [
      artifact('architecture', 'Project README', `https://github.com/${owner}/agentic-ai-workbench/blob/main/README.md`),
      artifact('checks', 'Backend CI workflow', `https://github.com/${owner}/agentic-ai-workbench/tree/main/.github/workflows`),
    ],
    stack: ['Agentic Workflow', 'Python', 'Ollama', 'LLM API', 'QA'],
    repoUrl: `https://github.com/${owner}/agentic-ai-workbench`,
    category: ['architecture', 'checks'],
  },
];

export const artifactFilters = [
  { id: 'all', ru: 'Все', en: 'All' },
  { id: 'api', ru: 'API и контракты', en: 'APIs & contracts' },
  { id: 'architecture', ru: 'Архитектура и C4', en: 'Architecture & C4' },
  { id: 'database', ru: 'БД и данные', en: 'Databases & data' },
  { id: 'checks', ru: 'AI Safety и проверки', en: 'AI Safety & checks' },
];
