import { useState } from 'react';
import './role-portfolio.css';

const BASE = import.meta.env.BASE_URL;
const PROJECTS = {
  'ai-qa': [
    { title: 'VIWI / VSM', subtitle: 'Quality Gates для сборки интерфейсов', url: 'https://ekatmoz88-alt.github.io/viwi-vsm-architecture/', description: 'Правила перевода интерфейса и несколько проверок перед сборкой. Они помогают заранее находить ошибки и не выпускать сборку, пока обязательные проверки не пройдены.', tags: ['Quality Gates', 'Localization', 'Build validation'] },
    { title: 'Network Schedule', subtitle: 'Проверка фактов и границ знания', url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/', description: 'Разбор того, как планировщик работает со временем и маршрутами. В документации отдельно указано, что подтверждено материалами, а что пока неизвестно.', tags: ['Evidence-First', 'Scheduling', 'Routing'] },
    { title: 'API Docs V2', subtitle: 'Машиночитаемые контракты и CI-проверки', url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/', description: 'Описание REST API по OpenAPI 3.1 и SOAP/WSDL. Автоматические проверки находят ошибки в API-спецификациях и документации до их публикации.', tags: ['OpenAPI 3.1', 'Spectral', 'Redocly', 'GitHub Actions'] },
    { title: 'ППО «Территория»', subtitle: 'Архитектурные доказательства', url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/', description: 'Описание ППО «Территория» с анализом структур данных Oracle (CORE_*) и SOAP-взаимодействий. АРМ «Дешифратор» рассматривается отдельно: локальное приложение WPF с базой SQLite. Требования, найденные факты и результаты проверок показаны отдельно.', tags: ['Evidence boundaries', 'Oracle CORE_*', 'SOAP', 'SQLite'] },
    { title: 'Architecture Case Studies', subtitle: 'Архитектура по исходному коду', url: 'https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/architecture-case-studies.html', description: 'Разбор RUDP, Infotainment, WolfSSL и Valhalla по исходному коду C/C++ с представлением структуры в схемах C4 и Sequence.', tags: ['C/C++', 'C4', 'Sequence'] },
  ],
  'tw-sa': [
    { title: 'VIWI / VSM', subtitle: { ru: 'Логическая архитектура компонентов и потоки трансформации данных', en: 'Logical component architecture and data transformation flows' }, url: 'https://ekatmoz88-alt.github.io/viwi-vsm-architecture/', description: { ru: 'Описание логической архитектуры компонентов и связей между ними. Показаны потоки преобразования данных, а также правила проверки качества спецификаций и согласованности описаний.', en: 'Documents the logical architecture of components and their relationships. Describes data transformation flows and the rules used to check specification quality and consistency.' }, tags: ['Component architecture', 'Data flows', 'Specification QA'] },
    { title: 'API Docs V2', subtitle: 'REST / SOAP и документация разработчика', url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/', description: 'OpenAPI 3.1, REST, SOAP/WSDL, Supabase Edge Functions и PostgreSQL. Документация API и автоматические проверки в CI/CD.', tags: ['OpenAPI 3.1', 'REST', 'SOAP/WSDL', 'CI/CD'] },
    { title: 'ППО «Территория»', subtitle: 'Системный анализ и пять архитектурных представлений', url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/', description: 'Описание ППО «Территория», структур данных Oracle (CORE_*) и SOAP-интеграций. АРМ «Дешифратор» рассматривается отдельно как автономное WPF-приложение с локальной БД SQLite.', tags: ['System analysis', 'Oracle CORE_*', 'SOAP', 'SQLite'] },
    { title: 'Oracle Global11', subtitle: 'Модель данных и OLAP', url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/', description: 'Анализ Oracle 11g, работа с Oracle DMRS, описание OLAP-моделей и словаря данных.', tags: ['Oracle 11g', 'OLAP', 'DMRS', 'Data Dictionary'] },
    { title: 'Network Schedule', subtitle: 'Документация алгоритмов планирования', url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/', description: 'Анализ временных слотов и маршрутизации сетевого планировщика. В документации явно отделены подтверждённые факты от неизвестных деталей.', tags: ['Scheduling', 'Routing', 'Evidence-based docs'] },
    { title: 'Architecture Case Studies', subtitle: 'Реверс-инжиниринг по исходному коду', url: 'https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/architecture-case-studies.html', description: 'Разбор RUDP, Infotainment, WolfSSL и Valhalla по исходному коду C/C++. Архитектурные схемы C4 и Sequence.', tags: ['C/C++', 'C4', 'Sequence'] },
  ],
};
const COPY = {
  'ai-qa': {
    ru: { eyebrow: 'AI QUALITY · EVIDENCE-FIRST · QUALITY GATES', title: 'Архитектор планов ИИ / Инженер по проверке качества ИИ', intro: 'Разрабатываю понятные правила проверки для ИИ и автоматические проверки, которые помогают находить ошибки. Каждый вывод должен опираться на факты, а не на догадки.', focus: 'Quality Gates — это проверки, которые должны пройти до принятия результата. Evidence-First — сначала подтверждения, потом выводы: неизвестное не выдаётся за факт.', projects: 'Практические кейсы', home: 'Все направления', open: 'Открыть проект', lang: 'Язык' },
    en: { eyebrow: 'AI QUALITY · EVIDENCE-FIRST · QUALITY GATES', title: 'AI Plan Architect / AI QA Engineer', intro: 'Designing verifiable rules, machine-readable contracts and context boundaries for LLMs and AI agents. The core principle: conclusions must be evidence-based and checks must be reproducible.', focus: 'Quality is evaluated against explicit criteria. Verified facts are kept separate from assumptions and unknown details.', projects: 'Project case studies', home: 'All tracks', open: 'Open project', lang: 'Language' },
  },
  'tw-sa': {
    ru: { eyebrow: 'API · SYSTEM ANALYSIS · DOCS-AS-CODE', title: 'Технический писатель / Системный аналитик', intro: 'Документирование REST и SOAP API, анализ программных систем и баз данных, восстановление архитектуры по исходному коду, создание схем и спецификаций.', focus: 'Фокус на понятных API-контрактах, точных моделях данных, архитектурных представлениях и документации, которую можно проверять и сопровождать.', projects: 'Проекты и технические кейсы', home: 'Все направления', open: 'Открыть проект', lang: 'Язык' },
    en: { eyebrow: 'API · SYSTEM ANALYSIS · DOCS-AS-CODE', title: 'Technical Writer / Systems Analyst', intro: 'Documenting REST and SOAP APIs, analyzing software systems and databases, reconstructing architecture from source code, and creating diagrams and specifications.', focus: 'Focused on clear API contracts, accurate data models, architecture views and documentation that can be validated and maintained.', projects: 'Projects and technical case studies', home: 'All tracks', open: 'Open project', lang: 'Language' },
  },
};
export default function RolePortfolio({ role }) {
  const [language, setLanguage] = useState('ru');
  const copy = COPY[role][language];
  const projects = PROJECTS[role];
  return <div className="role-page">
    <header className="role-header">
      <a className="role-brand" href={BASE}>Portfolio</a>
      <nav className="role-nav" aria-label="Portfolio navigation">
        <a href={`${BASE}?role=ai-qa`} aria-current={role === 'ai-qa' ? 'page' : undefined}>AI QA</a>
        <a href={`${BASE}?role=tw-sa`} aria-current={role === 'tw-sa' ? 'page' : undefined}>Technical Writer</a>
        <a href={BASE}>{copy.home}</a>
      </nav>
      <div className="role-language" aria-label={copy.lang}>
        <button type="button" className={language === 'ru' ? 'active' : ''} onClick={() => setLanguage('ru')}>RU</button>
        <button type="button" className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button>
      </div>
    </header>
    <main className="role-main">
      <section className="role-hero">
        <p className="role-eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p className="role-intro">{copy.intro}</p>
        <p className="role-focus">{copy.focus}</p>
      </section>
      <section className="role-projects" aria-labelledby="role-projects-title">
        <div className="role-section-heading"><div><p className="role-eyebrow">SELECTED WORK</p><h2 id="role-projects-title">{copy.projects}</h2></div><span>{projects.length} case studies</span></div>
        <div className="role-project-grid">
          {projects.map((project, index) => <article className="role-project-card" key={project.title}>
            <span className="role-project-number">{String(index + 1).padStart(2, '0')}</span>
            <h3>{project.title}</h3><h4>{typeof project.subtitle === 'string' ? project.subtitle : project.subtitle[language]}</h4><p>{typeof project.description === 'string' ? project.description : project.description[language]}</p>
            <ul className="role-tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            <a href={project.url} target="_blank" rel="noopener noreferrer">{copy.open} ↗</a>
          </article>)}
        </div>
      </section>
    </main>
    <footer className="role-footer"><span>Portfolio · ekatmoz88-alt</span><a href="https://github.com/ekatmoz88-alt" target="_blank" rel="noopener noreferrer">GitHub ↗</a></footer>
  </div>;
}
