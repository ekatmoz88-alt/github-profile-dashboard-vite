import './role-portfolio.css';

const BASE = import.meta.env.BASE_URL;

const GROUPS = [
  {
    title: 'Техническая документация и анализ систем',
    description: 'API-контракты, архитектура, модели данных и описание поведения программ.',
    projects: [
      {
        title: 'VIWI / VSM',
        subtitle: 'Логическая архитектура компонентов и потоки трансформации данных',
        url: 'https://ekatmoz88-alt.github.io/viwi-vsm-architecture/',
        description: 'Описание логической архитектуры компонентов и связей между ними. Показаны потоки преобразования данных, а также правила проверки качества спецификаций и согласованности описаний.',
        tags: ['Component architecture', 'Data flows', 'Specification QA'],
      },
      {
        title: 'API Docs V2',
        subtitle: 'REST / SOAP и документация разработчика',
        url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
        description: 'OpenAPI 3.1, REST, SOAP/WSDL, Supabase Edge Functions и PostgreSQL. Документация API и автоматические проверки в CI/CD.',
        tags: ['OpenAPI 3.1', 'REST', 'SOAP/WSDL', 'CI/CD'],
      },
      {
        title: 'UMMS Local SOAP Stand',
        subtitle: 'Восстановление SOAP-контракта и локальная проверка клиента',
        url: 'https://umms-local-stand.vercel.app/',
        repoUrl: 'https://github.com/ekatmoz88-alt/umms-local-stand',
        description: 'Восстановлены девять операций по C# SOAP-прокси. Локальный SOAP 1.1 mock реализует три операции: searchPersonFile, processS3 и rollbackS3. Три Python-теста проверяют структуру запроса и обработку rollbackS3. Последний проверенный CI run #74 завершился успешно. Совместимость с настоящим сервером UMMS не проверялась.',
        tags: ['SOAP 1.1', 'C# Proxy', 'Mock Testing', 'Python', 'GitHub Actions'],
      },
      {
        title: 'ППО «Территория»',
        subtitle: 'Системный анализ и архитектурные представления',
        url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
        description: 'Описание ППО «Территория», структур данных Oracle (CORE_*) и SOAP-интеграций. АРМ «Дешифратор» рассматривается отдельно как автономное WPF-приложение с локальной БД SQLite.',
        tags: ['System analysis', 'Oracle CORE_*', 'SOAP', 'SQLite'],
      },
      {
        title: 'Oracle Global11',
        subtitle: 'Модель данных и OLAP',
        url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/',
        description: 'Анализ Oracle 11g, работа с Oracle DMRS, описание OLAP-моделей и словаря данных.',
        tags: ['Oracle 11g', 'OLAP', 'DMRS', 'Data Dictionary'],
      },
      {
        title: 'Network Schedule',
        subtitle: 'Документация алгоритмов планирования',
        url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/',
        description: 'Анализ временных слотов и маршрутизации сетевого планировщика. В документации явно отделены подтверждённые факты от неизвестных деталей.',
        tags: ['Scheduling', 'Routing', 'Evidence-based docs'],
      },
      {
        title: 'Architecture Case Studies',
        subtitle: 'Реверс-инжиниринг по исходному коду',
        url: 'https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/architecture-case-studies.html',
        description: 'Разбор RUDP, Infotainment, WolfSSL и Valhalla по исходному коду C/C++. Архитектурные схемы C4 и Sequence.',
        tags: ['C/C++', 'C4', 'Sequence'],
      },
    ],
  },
  {
    title: 'Работа с ИИ',
    description: 'Проверка AI-артефактов, утверждений и последовательности работы агентов.',
    projects: [
      {
        title: 'AI Claim Verification',
        subtitle: 'Детерминированная проверка записей об утверждениях',
        url: 'https://github.com/ekatmoz88-alt/ai-claim-verification',
        description: 'Python CLI проверяет структурированные записи утверждений и доказательств: валидирует JSON Schema, Git-якоря (commit, blob, строки и SHA-256 строк) и правила ACV-METHOD 2.0. Формирует verification_status и publication_allowed; не вызывает LLM, не загружает внешние URL и не публикует данные в GitHub.',
        tags: ['Python CLI', 'JSON Schema', 'Git anchors', 'Policy checks'],
      },
      {
        title: 'Agentic AI Workbench',
        subtitle: 'Мультиагентный конвейер и оценка качества',
        url: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench',
        description: 'Платформа координации пяти специализированных ИИ-агентов (Analyst, Architect, Developer, Technical Writer, QA) с режимами воспроизводимого тестирования.',
        tags: ['Multi-Agent', 'FastAPI', 'Ollama', 'Evaluation'],
      },
    ],
  },
  {
    title: 'Исследование и аудит',
    description: 'Реестры материалов, проверка источников и границы подтверждённых данных.',
    projects: [
      {
        title: 'Аудит старых систем и документации',
        subtitle: 'Реестр проектов, архивов и границ подтверждённых данных',
        url: 'https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/portfolio-audit.html',
        description: 'Сводный аудит консолидации репозиториев и технических материалов: ППО «Территория», «Дешифратор», UMMS, Oracle Global11 / DMRS, Orders API и ADP201P4. Зафиксированы канонические источники, сохранённые материалы и границы систем; аудит не подменяет технические выводы по каждому модулю.',
        tags: ['Legacy systems', 'Documentation audit', 'Repository registry', 'Evidence boundaries'],
      },
    ],
  },
];

const TOTAL_PROJECTS = GROUPS.reduce((sum, group) => sum + group.projects.length, 0);

export default function RolePortfolio() {
  return (
    <div className="role-page">
      <header className="role-header">
        <a className="role-brand" href={BASE}>Портфолио</a>
        <nav className="role-nav" aria-label="Основная навигация">
          <a href={BASE}>Главная</a>
          <a href={`${BASE}?view=projects`} aria-current="page">Проекты</a>
        </nav>
      </header>
      <main className="role-main">
        <section className="role-hero">
          <p className="role-eyebrow">ПРОЕКТЫ · АНАЛИЗ · ПРОВЕРКА</p>
          <h1>Практические проекты</h1>
          <p className="role-intro">Исследование программных систем, техническая документация и проверка результатов работы ИИ.</p>
          <p className="role-focus">В каждом проекте важно отделять то, что подтверждено исходным кодом и проверками, от ограничений и вопросов, которые пока не удалось установить.</p>
        </section>
        <section className="role-projects" aria-label="Список проектов">
          <div className="role-section-heading">
            <div><p className="role-eyebrow">ПОРТФОЛИО</p><h2>Все проекты</h2></div>
            <span>{TOTAL_PROJECTS} проектов</span>
          </div>
          {GROUPS.map((group) => (
            <section className="project-group" key={group.title}>
              <div className="project-group-heading">
                <h2>{group.title}</h2>
                <p>{group.description}</p>
              </div>
              <div className="role-project-grid">
                {group.projects.map((project, index) => (
                  <article className="role-project-card" key={project.title}>
                    <span className="role-project-number">{String(index + 1).padStart(2, '0')}</span>
                    <h3>{project.title}</h3>
                    <h4>{project.subtitle}</h4>
                    <p>{project.description}</p>
                    <ul className="role-tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                    <a href={project.url} target="_blank" rel="noopener noreferrer">Открыть проект ↗</a>
                    {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </section>
      </main>
      <footer className="role-footer"><span>Портфолио · ekatmoz88-alt</span><a href="https://github.com/ekatmoz88-alt" target="_blank" rel="noopener noreferrer">GitHub ↗</a></footer>
    </div>
  );
}
