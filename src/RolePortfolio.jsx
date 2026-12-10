import { useState } from 'react';
import './role-portfolio.css';

const BASE = import.meta.env.BASE_URL;
const PROJECTS = {
  'ai-qa': [
    { title: 'VIWI / VSM', subtitle: 'Quality Gates для сборки интерфейсов', url: 'https://ekatmoz88-alt.github.io/viwi-vsm-architecture/', description: 'Правила перевода интерфейса и несколько проверок перед сборкой. Они помогают заранее находить ошибки и не выпускать сборку, пока обязательные проверки не пройдены.', tags: ['Quality Gates', 'Localization', 'Build validation'] },
    { title: 'Network Schedule', subtitle: 'Проверка фактов и границ знания', url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/', description: 'Разбор того, как планировщик работает со временем и маршрутами. В документации отдельно указано, что подтверждено материалами, а что пока неизвестно.', tags: ['Evidence-First', 'Scheduling', 'Routing'] },
    { title: 'API Docs V2', subtitle: 'Машиночитаемые контракты и CI-проверки', url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/', description: 'Описание REST API по OpenAPI 3.1 и SOAP/WSDL. Автоматические проверки находят ошибки в API-спецификациях и документации до их публикации.', tags: ['OpenAPI 3.1', 'Spectral', 'Redocly', 'GitHub Actions'] },
    { title: 'ППО «Территория» и АРМ «Дешифратор»', subtitle: 'Исследование единого программного комплекса', url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/', description: 'Исследование компонентов, моделей данных Oracle (CORE_*), SOAP-взаимодействий UMMS и локального хранения в SQLite. Подтверждённые связи отделены от сведений, которые исходники не позволяют установить.', tags: ['System investigation', 'Oracle CORE_*', 'UMMS SOAP', 'SQLite'] },
    { title: 'Oracle Global11', subtitle: 'Инвентаризация реляционной и OLAP-модели', url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/', description: 'Анализ метаданных Oracle DMRS: 1 куб, 3 меры, 5 измерений, 7 иерархий, 24 уровня, 31 rollup-связь, 9 таблиц и 140 столбцов. Проектирование в Data Modeler отделено от подтверждения фактического развёртывания.', tags: ['Oracle 11g', 'DMRS', 'OLAP', 'Data Model'] },
    { title: 'UMMS SOAP Reference', subtitle: 'Проверка контракта интеграции', url: 'https://umms-soap-reference.vercel.app/', description: 'Инвентаризация 9 SOAP-операций и справочных полей по UmmsNp.cs. Отдельно зафиксировано: ID-поля в моделях запросов и ответов сами по себе не доказывают наличие отдельных справочных endpoint-ов.', tags: ['SOAP', 'C# source analysis', 'Contract validation'] },
    { title: 'AI Claim Verification', subtitle: 'Детерминированная проверка утверждений ИИ', url: 'https://github.com/ekatmoz88-alt/ai-claim-verification', description: 'Python-пайплайн проверяет утверждения по заданным правилам и доказательствам. Результаты связаны с Git SHA, JSON Schema и CI-гейтами; итоговый статус определяет детерминированный Orchestrator.', tags: ['Python', 'Evidence validation', 'JSON Schema', 'CI'] },
    { title: 'Architecture Case Studies', subtitle: 'Архитектура по исходному коду', url: 'https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/architecture-case-studies.html', description: 'Разбор RUDP, Infotainment, WolfSSL и Valhalla по исходному коду C/C++ с представлением структуры в схемах C4 и Sequence.', tags: ['C/C++', 'C4', 'Sequence'] },
  ],
  'tw-sa': [
    { title: 'VIWI / VSM', subtitle: { ru: 'Логическая архитектура компонентов и потоки трансформации данных', en: 'Logical component architecture and data transformation flows' }, url: 'https://ekatmoz88-alt.github.io/viwi-vsm-architecture/', description: { ru: 'Описание логической архитектуры компонентов и связей между ними. Показаны потоки преобразования данных, а также правила проверки качества спецификаций и согласованности описаний.', en: 'Documents the logical architecture of components and their relationships. Describes data transformation flows and the rules used to check specification quality and consistency.' }, tags: ['Component architecture', 'Data flows', 'Specification QA'] },
    { title: 'API Docs V2', subtitle: 'REST / SOAP и документация разработчика', url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/', description: 'Спецификации REST API на OpenAPI 3.1 и SOAP/WSDL. Проверки структуры и согласованности документации автоматизированы и выполняются в CI.', tags: ['OpenAPI 3.1', 'REST', 'SOAP/WSDL', 'CI/CD'] },
    { title: 'ППО «Территория» и АРМ «Дешифратор»', subtitle: 'Системный анализ единого программного комплекса', url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/', description: 'Исследование компонентов, моделей данных Oracle (CORE_*), SOAP-взаимодействий UMMS и локального хранения в SQLite. Документированы подтверждённые связи и границы доступных доказательств.', tags: ['System analysis', 'Oracle CORE_*', 'UMMS SOAP', 'SQLite'] },
    { title: 'Oracle Global11', subtitle: 'Инвентаризация реляционной и OLAP-модели', url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/', description: 'Анализ метаданных Oracle DMRS: 1 куб, 3 меры, 5 измерений, 7 иерархий, 24 уровня, 31 rollup-связь, 9 таблиц и 140 столбцов. Проектирование в Data Modeler отделено от подтверждения фактического развёртывания.', tags: ['Oracle 11g', 'DMRS', 'OLAP', 'Data Model'] },
    { title: 'Network Schedule', subtitle: 'Документация алгоритмов планирования', url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/', description: 'Анализ временных слотов и маршрутизации сетевого планировщика. В документации явно отделены подтверждённые факты от неизвестных деталей.', tags: ['Scheduling', 'Routing', 'Evidence-based docs'] },
    { title: 'Architecture Case Studies', subtitle: 'Реверс-инжиниринг по исходному коду', url: 'https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/architecture-case-studies.html', description: 'Разбор RUDP, Infotainment, WolfSSL и Valhalla по исходному коду C/C++. Архитектурные схемы C4 и Sequence.', tags: ['C/C++', 'C4', 'Sequence'] },
  ],
};
const COPY = {
  'ai-qa': {
    ru: { eyebrow: 'AI WORKFLOW · ИССЛЕДОВАНИЕ · ПРОВЕРКА', title: 'Исследование и проверка работы ИИ-агентов', intro: 'Формулирую точные задания и ограничения для ИИ-агентов, задаю проверяемую последовательность работы и оцениваю результат по исходным данным и критериям задачи.', focus: 'Проверяю ход работы агента от постановки задачи до итогового результата. Сопоставляю созданные ИИ документы и схемы с исходным кодом, моделями данных и другими доступными доказательствами. Отделяю подтверждённые факты от неподтверждённых утверждений.', projects: 'Практические проекты', home: 'Главная страница', open: 'Открыть проект', lang: 'Язык' },
    en: { eyebrow: 'AI INSTRUCTIONS · INVESTIGATION · VALIDATION', title: 'AI Agent Configuration and Result Validation', intro: 'Writing precise tasks and instructions, defining the agent workflow, and checking whether the output matches the task and source material.', focus: 'Investigating source code and comparing it with AI-generated documentation and diagrams. Identifying errors and separating verified facts from unsupported claims.', projects: 'Practical projects', home: 'Home page', open: 'Open project', lang: 'Language' },
  },
  'tw-sa': {
    ru: { eyebrow: 'API · АНАЛИЗ СИСТЕМ · ТЕХНИЧЕСКАЯ ДОКУМЕНТАЦИЯ', title: 'Техническая документация и системный анализ', intro: 'Документирую REST и SOAP API, исследую программные системы и структуры баз данных, восстанавливаю архитектуру по исходному коду и проверяю согласованность технических описаний.', focus: 'Основное внимание — точности API-контрактов, моделей данных и архитектурных схем, а также проверяемости документации по исходным материалам.', projects: 'Проекты и технические кейсы', home: 'Все направления', open: 'Открыть проект', lang: 'Язык' },
    en: { eyebrow: 'API · SYSTEM ANALYSIS · DOCS-AS-CODE', title: 'Technical Writer / Systems Analyst', intro: 'Documenting REST and SOAP APIs, analyzing software systems and databases, reconstructing architecture from source code, and creating diagrams and specifications.', focus: 'Focused on clear API contracts, accurate data models, architecture views and documentation that can be validated and maintained.', projects: 'Projects and technical case studies', home: 'All tracks', open: 'Open project', lang: 'Language' },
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
        <a href={`${BASE}?role=ai-qa`} aria-current={role === 'ai-qa' ? 'page' : undefined}>Работа с ИИ</a>
        <a href={`${BASE}?role=tw-sa`} aria-current={role === 'tw-sa' ? 'page' : undefined}>Техническая документация</a>
        <a href={BASE}>{copy.home}</a>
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
            <a href={project.url} target="_blank" rel="noopener noreferrer">{copy.open} ↗</a>
          </article>)}
        </div>
      </section>
    </main>
    <footer className="role-footer"><span>Портфолио · ekatmoz88-alt</span><a href="https://github.com/ekatmoz88-alt" target="_blank" rel="noopener noreferrer">GitHub ↗</a></footer>
  </div>;
}
