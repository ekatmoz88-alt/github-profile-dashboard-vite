import { useState } from 'react';
import './role-portfolio.css';

const BASE = import.meta.env.BASE_URL;
const PROJECTS = {
  'ai-qa': [
    { title: 'AI Claim Verification', subtitle: 'Детерминированная проверка записей об утверждениях', url: 'https://github.com/ekatmoz88-alt/ai-claim-verification', description: 'Python CLI проверяет структурированные записи утверждений и доказательств: валидирует JSON Schema, Git-якоря (commit, blob, строки и SHA-256 строк) и правила ACV-METHOD 2.0. Формирует verification_status и publication_allowed; не вызывает LLM, не загружает внешние URL и не публикует данные в GitHub.', tags: ['Python CLI', 'JSON Schema', 'Git anchors', 'Policy checks'] },
    { title: 'Agentic AI Workbench', subtitle: 'Мультиагентный конвейер и оценка качества', url: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench', description: 'Платформа координации пяти специализированных ИИ-агентов (Analyst, Architect, Developer, Technical Writer, QA) с режимами воспроизводимого тестирования.', tags: ['Multi-Agent', 'FastAPI', 'Ollama', 'Evaluation'] },
    { title: 'VIWI / VSM', subtitle: 'Quality Gates для сборки интерфейсов', url: 'https://ekatmoz88-alt.github.io/viwi-vsm-architecture/', description: 'Правила перевода интерфейса и несколько проверок перед сборкой. Они помогают заранее находить ошибки и не выпускать сборку, пока обязательные проверки не пройдены.', tags: ['Quality Gates', 'Localization', 'Build validation'] },
    { title: 'Network Schedule', subtitle: 'Проверка фактов и границ знания', url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/', description: 'Разбор того, как планировщик работает со временем и маршрутами. В документации отдельно указано, что подтверждено материалами, а что пока неизвестно.', tags: ['Evidence-First', 'Scheduling', 'Routing'] },
    { title: 'API Docs V2', subtitle: 'Машиночитаемые контракты и CI-проверки', url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/', description: 'Описание REST API по OpenAPI 3.1 и SOAP/WSDL. Автоматические проверки находят ошибки в API-спецификациях и документации до их публикации.', tags: ['OpenAPI 3.1', 'Spectral', 'Redocly', 'GitHub Actions'] },
    { title: 'ППО «Территория»', subtitle: 'Архитектурные доказательства', url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/', description: 'Описание ППО «Территория» с анализом структур данных Oracle (CORE_*) и SOAP-взаимодействий. АРМ «Дешифратор» рассматривается отдельно: локальное приложение WPF с базой SQLite. Требования, найденные факты и результаты проверок показаны отдельно.', tags: ['Evidence boundaries', 'Oracle CORE_*', 'SOAP', 'SQLite'] },
    { title: 'Architecture Case Studies', subtitle: 'Архитектура по исходному коду', url: 'https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/architecture-case-studies.html', description: 'Разбор RUDP, Infotainment, WolfSSL и Valhalla по исходному коду C/C++ с представлением структуры в схемах C4 и Sequence.', tags: ['C/C++', 'C4', 'Sequence'] },
  ],
  'tw-sa': [
    { title: 'AI Claim Verification', subtitle: 'Детерминированная проверка записей об утверждениях', url: 'https://github.com/ekatmoz88-alt/ai-claim-verification', description: 'Python CLI проверяет структурированные записи утверждений и доказательств: валидирует JSON Schema, Git-якоря (commit, blob, строки и SHA-256 строк) и правила ACV-METHOD 2.0. Формирует verification_status и publication_allowed; не вызывает LLM, не загружает внешние URL и не публикует данные в GitHub.', tags: ['Python CLI', 'JSON Schema', 'Git anchors', 'Policy checks'] },
    { title: 'VIWI / VSM', subtitle: { ru: 'Логическая архитектура компонентов и потоки трансформации данных', en: 'Logical component architecture and data transformation flows' }, url: 'https://ekatmoz88-alt.github.io/viwi-vsm-architecture/', description: { ru: 'Описание логической архитектуры компонентов и связей между ними. Показаны потоки преобразования данных, а также правила проверки качества спецификаций и согласованности описаний.', en: 'Documents the logical architecture of components and their relationships. Describes data transformation flows and the rules used to check specification quality and consistency.' }, tags: ['Component architecture', 'Data flows', 'Specification QA'] },
    { title: 'API Docs V2', subtitle: 'REST / SOAP и документация разработчика', url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/', description: 'OpenAPI 3.1, REST, SOAP/WSDL, Supabase Edge Functions и PostgreSQL. Документация API и автоматические проверки в CI/CD.', tags: ['OpenAPI 3.1', 'REST', 'SOAP/WSDL', 'CI/CD'] },
    { title: 'UMMS Local SOAP Stand', subtitle: 'Восстановление SOAP-контракта и локальная проверка клиента', url: 'https://umms-local-stand.vercel.app/', repoUrl: 'https://github.com/ekatmoz88-alt/umms-local-stand', description: 'Восстановила девять операций по C# SOAP-прокси. Локальный SOAP 1.1 mock реализует три операции: searchPersonFile, processS3 и rollbackS3. Три Python-теста проверяют структуру запроса и обработку rollbackS3. Последний проверенный CI run #74 завершился успешно. Совместимость с настоящим сервером UMMS не проверялась.', tags: ['SOAP 1.1', 'C# Proxy', 'Mock Testing', 'Python', 'GitHub Actions'] },
    { title: 'ППО «Территория»', subtitle: 'Системный анализ и пять архитектурных представлений', url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/', description: 'Описание ППО «Территория», структур данных Oracle (CORE_*) и SOAP-интеграций. АРМ «Дешифратор» рассматривается отдельно как автономное WPF-приложение с локальной БД SQLite.', tags: ['System analysis', 'Oracle CORE_*', 'SOAP', 'SQLite'] },
    { title: 'Oracle Global11', subtitle: 'Модель данных и OLAP', url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/', description: 'Анализ Oracle 11g, работа с Oracle DMRS, описание OLAP-моделей и словаря данных.', tags: ['Oracle 11g', 'OLAP', 'DMRS', 'Data Dictionary'] },
    { title: 'Network Schedule', subtitle: 'Документация алгоритмов планирования', url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/', description: 'Анализ временных слотов и маршрутизации сетевого планировщика. В документации явно отделены подтверждённые факты от неизвестных деталей.', tags: ['Scheduling', 'Routing', 'Evidence-based docs'] },
    { title: 'Architecture Case Studies', subtitle: 'Реверс-инжиниринг по исходному коду', url: 'https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/architecture-case-studies.html', description: 'Разбор RUDP, Infotainment, WolfSSL и Valhalla по исходному коду C/C++. Архитектурные схемы C4 и Sequence.', tags: ['C/C++', 'C4', 'Sequence'] },
    { title: 'Аудит старых систем и документации', subtitle: 'Реестр проектов, архивов и границ подтверждённых данных', url: 'https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/portfolio-audit.html', description: 'Сводный аудит консолидации репозиториев и технических материалов: ППО «Территория», «Дешифратор», UMMS, Oracle Global11 / DMRS, Orders API и ADP201P4. Зафиксированы канонические источники, сохранённые материалы и границы систем; аудит не подменяет технические выводы по каждому модулю.', tags: ['Legacy systems', 'Documentation audit', 'Repository registry', 'Evidence boundaries'] },
  ],
};
const COPY = {
  'ai-qa': {
    ru: { eyebrow: 'ИССЛЕДОВАНИЕ AI-WORKFLOW · ДОКАЗАТЕЛЬНАЯ ПРОВЕРКА', title: 'Исследование AI-workflow и проверка результатов', intro: 'Исследую последовательность этапов, данные и артефакты AI-агентов на примере доступных проектов. Сверяю технические утверждения с исходным кодом, контрактами и тестами.', focus: 'Описываю только то, что подтверждается кодом и проверками; отделяю реализованные функции от ограничений и незавершённых интеграций.', projects: 'Практические проекты', home: 'Все проекты', open: 'Открыть проект', lang: 'Язык' },
    en: { eyebrow: 'AI WORKFLOW INVESTIGATION · EVIDENCE-BASED VALIDATION', title: 'Investigating AI Workflows and Validating Their Outputs', intro: 'I examine workflow stages, data and artifacts in available projects, then verify technical claims against source code, contracts and tests.', focus: 'I describe only what source code and checks support, distinguishing implemented behavior from limitations and unfinished integrations.', projects: 'Practical projects', home: 'Home page', open: 'Open project', lang: 'Language' },
  },
  'tw-sa': {
    ru: { eyebrow: 'API · SYSTEM ANALYSIS · DOCS-AS-CODE', title: 'Технический писатель / Системный аналитик', intro: 'Документирование REST и SOAP API, анализ программных систем и баз данных, восстановление архитектуры по исходному коду, создание схем и спецификаций.', focus: 'Фокус на понятных API-контрактах, точных моделях данных, архитектурных представлениях и документации, которую можно проверять и сопровождать.', projects: 'Проекты и технические кейсы', home: 'Все направления', open: 'Открыть проект', lang: 'Язык' },
    en: { eyebrow: 'API · SYSTEM ANALYSIS · DOCS-AS-CODE', title: 'Technical Writer / Systems Analyst', intro: 'Documenting REST and SOAP APIs, analyzing software systems and databases, reconstructing architecture from source code, and creating diagrams and specifications.', focus: 'Focused on clear API contracts, accurate data models, architecture views and documentation that can be validated and maintained.', projects: 'Projects and technical case studies', home: 'All projects', open: 'Open project', lang: 'Language' },
  },
};
export default function RolePortfolio({ role }) {
  const [language, setLanguage] = useState('ru');
  const copy = COPY[role][language];
  const projects = PROJECTS[role];
  return <div className="role-page">
    <header className="role-header">
      <a className="role-brand" href={BASE}>Портфолио</a>
      <nav className="role-nav" aria-label="Навигация по портфолио">
        <a href={BASE}>Главная страница</a>
        <a href={`${BASE}?role=ai-qa`} aria-current={role === 'ai-qa' ? 'page' : undefined}>Работа с ИИ</a>
        <a href={`${BASE}?role=tw-sa`} aria-current={role === 'tw-sa' ? 'page' : undefined}>Техническая документация</a>
      </nav>
      <div className="role-language" aria-label="Язык"><span>Русский</span></div>
    </header>
    <main className="role-main">
      <section className="role-hero">
        <p className="role-eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p className="role-intro">{copy.intro}</p>
        <p className="role-focus">{copy.focus}</p>
      </section>
      <section className="role-projects" aria-labelledby="role-projects-title">
        <div className="role-section-heading"><div><p className="role-eyebrow">ПРОЕКТЫ</p><h2 id="role-projects-title">{copy.projects}</h2></div><span>{projects.length} проектов</span></div>
        <div className="role-project-grid">
          {projects.map((project, index) => <article className="role-project-card" key={project.title}>
            <span className="role-project-number">{String(index + 1).padStart(2, '0')}</span>
            <h3>{project.title}</h3><h4>{typeof project.subtitle === 'string' ? project.subtitle : project.subtitle[language]}</h4><p>{typeof project.description === 'string' ? project.description : project.description[language]}</p>
            <ul className="role-tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            <a href={project.url} target="_blank" rel="noopener noreferrer">{copy.open} ↗</a>{project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
          </article>)}
        </div>
      </section>
    </main>
    <footer className="role-footer"><span>Портфолио · ekatmoz88-alt</span><a href="https://github.com/ekatmoz88-alt" target="_blank" rel="noopener noreferrer">GitHub ↗</a></footer>
  </div>;
}
