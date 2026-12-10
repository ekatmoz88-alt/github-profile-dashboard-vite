import { useState } from 'react';
import './PortfolioShowcase.css';

const PROJECTS = {
  ru: [
    {
      number: '01',
      title: 'AI Claim Verification',
      subtitle: 'Проверка технических утверждений, созданных ИИ',
      repoUrl: 'https://github.com/ekatmoz88-alt/ai-claim-verification',
      illustration: 'verify',
      intro: 'Инструмент проверяет, подтверждаются ли технические утверждения ИИ материалами проекта.',
      tasks: [
        'Сопоставляю утверждения с исходным кодом, конфигурацией и результатами CI.',
        'Связываю каждое утверждение с конкретными доказательствами.',
        'Применяю детерминированные правила оценки.',
        'Передаю решение о публикации проверяющему механизму, а не языковой модели.',
      ],
      plain: 'ИИ предлагает утверждение и доказательства. Итоговый статус определяет проверяющая логика.',
      status: 'Репозиторий проекта',
    },
    {
      number: '02',
      title: 'Agentic AI Workbench',
      subtitle: 'Проверка последовательной работы ИИ-агентов',
      repoUrl: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench',
      illustration: 'agents',
      intro: 'Прототип рабочего процесса, в котором специализированные агенты последовательно обрабатывают задачу и передают результаты друг другу.',
      tasks: [
        'Разделяю работу между Analyst, Architect, Developer, Technical Writer и QA.',
        'Использую типизированные результаты между этапами.',
        'Поддерживаю демонстрационный режим, локальную Ollama и удалённые LLM API.',
        'Проверяю результаты тестами и AI Evaluation Lab; автоматическая оценка не заменяет ручную проверку.',
      ],
      plain: 'Проверяю не только отдельный ответ ИИ, но и весь путь задачи от входных данных до результата.',
      status: 'Прототип реализован · развитие продолжается',
    },
    {
      number: '03',
      title: 'Исследование архитектуры программных систем',
      subtitle: 'Компоненты, связи и подтверждение по исходному коду',
      url: './architecture-case-studies.html',
      illustration: 'architecture',
      intro: 'Исследование существующих программных систем: от изучения исходного кода до описания подтверждённой структуры.',
      tasks: [
        'Выделяю компоненты и границы системы.',
        'Прослеживаю связи и потоки взаимодействия.',
        'Сверяю архитектурные схемы с исходным кодом.',
        'Отделяю подтверждённые сведения от предположений.',
      ],
      plain: 'Схема должна объяснять реальную систему, а не просто выглядеть убедительно.',
      status: 'Открыть исследовательские кейсы',
    },
    {
      number: '04',
      title: 'Документация API и анализ интеграций',
      subtitle: 'REST, SOAP и структура обмена данными',
      url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
      repoUrl: 'https://github.com/ekatmoz88-alt/api-docs-portfolio-v2',
      illustration: 'api',
      intro: 'Примеры документирования API-контрактов и описания взаимодействия между программными системами.',
      tasks: [
        'Описываю назначение интерфейсов и операции API.',
        'Разбираю структуру запросов и ответов.',
        'Использую OpenAPI и Swagger для представления REST-контрактов.',
        'Показываю форматы и сценарии обмена данными.',
      ],
      plain: 'Документация помогает понять, какие данные одна система отправляет другой и что получает в ответ.',
      status: 'Открыть портфолио документации',
    },
    {
      number: '05',
      title: 'UMMS SOAP Reference',
      subtitle: 'Исследование исторического SOAP-прокси',
      url: 'https://umms-soap-reference.vercel.app/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      illustration: 'soap',
      intro: 'Справочник по операциям и типам исторического .NET SOAP-прокси UMMS на основе анализа доступного кода.',
      tasks: [
        'Разбираю операции и структуры данных сгенерированного прокси.',
        'Отделяю подтверждённые элементы контракта от неподтверждённых предположений.',
        'Фиксирую ограничения проведённого исследования.',
        'Не выдаю локальную проверку клиента за вызов реального сервиса.',
      ],
      plain: 'Показываю, что действительно известно о SOAP-контракте и что ещё требует подтверждения.',
      status: 'Открыть справочник',
    },
    {
      number: '06',
      title: 'ППО «Территория» и АРМ «Дешифратор»',
      subtitle: 'Исследование компонентов и локального приложения',
      url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      illustration: 'territory',
      intro: 'Исследование структуры программного комплекса и отдельного рабочего места по доступным материалам и исходному коду.',
      tasks: [
        'Изучаю компоненты и границы подсистем.',
        'Анализирую структуры данных и связи между объектами.',
        'Исследую SOAP-интерфейсы и сценарии обмена.',
        'Отдельно рассматриваю локальное приложение и его хранилище SQLite.',
      ],
      plain: 'Разделяю большую систему на понятные части и проверяю, чем подтверждается связь между ними.',
      status: 'Открыть проект',
    },
    {
      number: '07',
      title: 'Oracle Global11: модель данных',
      subtitle: 'Структура базы и словарь данных',
      url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/',
      repoUrl: 'https://github.com/ekatmoz88-alt/global11-demo-data-platform',
      illustration: 'data',
      intro: 'Материалы по структуре модели данных Oracle, таблицам, связям и представлению данных.',
      tasks: [
        'Изучаю структуру объектов базы данных.',
        'Описываю таблицы и связи между ними.',
        'Систематизирую сведения в словаре данных.',
        'Рассматриваю структуру данных, используемую для OLAP.',
      ],
      plain: 'Создаю понятную карту данных: какие объекты существуют и как они связаны.',
      status: 'Открыть проект',
    },
    {
      number: '08',
      title: 'QuietGridLabs C4 Editor',
      subtitle: 'Редактор архитектурных схем',
      url: 'https://ekatmoz88-alt.github.io/quietgridlabs-c4-editor/',
      repoUrl: 'https://github.com/ekatmoz88-alt/quietgridlabs-c4-editor',
      illustration: 'c4',
      intro: 'Инструмент для визуального представления компонентов системы и связей между ними на уровнях C4.',
      tasks: [
        'Размещаю элементы системы на схеме.',
        'Показываю связи и направления взаимодействия.',
        'Разделяю представление системы по уровням C4.',
        'Использую схемы для объяснения структуры.',
      ],
      plain: 'Помогаю увидеть систему целиком и понять, как её части связаны между собой.',
      status: 'Открыть редактор',
    },
    {
      number: '09',
      title: 'Сетевая документация и планирование',
      subtitle: 'Топология, передача пакетов и временные слоты',
      url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/',
      repoUrl: 'https://github.com/ekatmoz88-alt/network-schedule-docs',
      illustration: 'network',
      intro: 'Технические материалы по сетевой топологии, передаче пакетов и планированию обмена.',
      tasks: [
        'Описываю топологию SpaceWire и Ethernet.',
        'Разбираю передачу пакетов и wormhole routing.',
        'Исследую условия возникновения deadlock.',
        'Рассматриваю распределение временных слотов и конфликты.',
      ],
      plain: 'Объясняю, как сообщения проходят через сеть и почему при планировании важен порядок передачи.',
      status: 'Открыть документацию',
    },
    {
      number: '10',
      title: 'Film Optics Analyzer',
      subtitle: 'Расчёт оптических характеристик тонких плёнок',
      url: 'https://github.com/ekatmoz88-alt/film-optics-analyzer/releases/tag/v1.0.0',
      repoUrl: 'https://github.com/ekatmoz88-alt/film-optics-analyzer',
      illustration: 'optics',
      intro: 'Python-приложение с открытым исходным кодом по лицензии MIT для расчёта характеристик многослойных тонкоплёночных структур.',
      tasks: [
        'Обрабатываю файлы проектов FilmMgr в формате .dan.',
        'Рассчитываю спектральные коэффициенты отражения, пропускания и поглощения.',
        'Сверяю результаты с контрольными примерами.',
        'Подготавливаю Python-дистрибутив и графическое приложение.',
      ],
      plain: 'Программа рассчитывает, какая часть света отражается, проходит через структуру и поглощается в её слоях.',
      status: 'Скачать релиз v1.0.0',
    },
  ],
  en: [
    {
      number: '01',
      title: 'AI Claim Verification',
      subtitle: 'Verifying AI-generated technical claims',
      repoUrl: 'https://github.com/ekatmoz88-alt/ai-claim-verification',
      illustration: 'verify',
      intro: 'A tool that checks whether AI-generated technical claims are supported by project evidence.',
      tasks: [
        'Compare claims with source code, configuration, and CI results.',
        'Link each claim to concrete evidence.',
        'Apply deterministic evidence-evaluation rules.',
        'Let the verification logic, not the language model, determine publication status.',
      ],
      plain: 'AI proposes a claim and evidence. The verification logic determines the final status.',
      status: 'Project repository',
    },
    {
      number: '02',
      title: 'Agentic AI Workbench',
      subtitle: 'Inspecting multi-agent workflows',
      repoUrl: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench',
      illustration: 'agents',
      intro: 'A workflow prototype in which specialized agents process a task in sequence and pass results between stages.',
      tasks: [
        'Separate work across Analyst, Architect, Developer, Technical Writer, and QA agents.',
        'Pass typed artifacts between workflow stages.',
        'Support demo mode, local Ollama, and remote LLM APIs.',
        'Use tests and the AI Evaluation Lab; automated evaluation does not replace manual review.',
      ],
      plain: 'I inspect the full task path, from input to the final result, not just one AI response.',
      status: 'Prototype implemented · ongoing development',
    },
    {
      number: '03',
      title: 'Software Architecture Investigation',
      subtitle: 'Components, relationships, and source-code evidence',
      url: './architecture-case-studies.html',
      illustration: 'architecture',
      intro: 'Investigation of existing software systems, from source-code review to evidence-based architecture descriptions.',
      tasks: [
        'Identify system components and boundaries.',
        'Trace relationships and interaction flows.',
        'Compare architecture diagrams with source code.',
        'Separate verified facts from assumptions.',
      ],
      plain: 'A diagram should describe the real system, not just look convincing.',
      status: 'Open case studies',
    },
    {
      number: '04',
      title: 'API Documentation & Integration Analysis',
      subtitle: 'REST, SOAP, and data exchange',
      url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
      repoUrl: 'https://github.com/ekatmoz88-alt/api-docs-portfolio-v2',
      illustration: 'api',
      intro: 'Examples of API contract documentation and descriptions of interactions between software systems.',
      tasks: [
        'Describe API purpose and operations.',
        'Review request and response structures.',
        'Use OpenAPI and Swagger to represent REST contracts.',
        'Document data formats and exchange scenarios.',
      ],
      plain: 'Documentation explains what one system sends to another and what it receives in return.',
      status: 'Open documentation portfolio',
    },
    {
      number: '05',
      title: 'UMMS SOAP Reference',
      subtitle: 'Investigating a legacy SOAP proxy',
      url: 'https://umms-soap-reference.vercel.app/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      illustration: 'soap',
      intro: 'A reference to operations and types found in the historical UMMS .NET SOAP proxy, based on available source code.',
      tasks: [
        'Inspect operations and data structures in the generated proxy.',
        'Separate confirmed contract elements from unverified assumptions.',
        'Record the limits of the investigation.',
        'Do not present local client validation as a call to the live service.',
      ],
      plain: 'The reference shows what is known about the SOAP contract and what still needs confirmation.',
      status: 'Open reference',
    },
    {
      number: '06',
      title: 'Territory System & Deshifrator Workstation',
      subtitle: 'Investigating system components and a local application',
      url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      illustration: 'territory',
      intro: 'An investigation of a software system and a separate workstation application, based on available materials and source code.',
      tasks: [
        'Inspect components and subsystem boundaries.',
        'Analyze data structures and object relationships.',
        'Investigate SOAP interfaces and exchange scenarios.',
        'Review the local application and its SQLite storage separately.',
      ],
      plain: 'I break a large system into understandable parts and check the evidence for their relationships.',
      status: 'Open project',
    },
    {
      number: '07',
      title: 'Oracle Global11: Data Model',
      subtitle: 'Database structure and data dictionary',
      url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/',
      repoUrl: 'https://github.com/ekatmoz88-alt/global11-demo-data-platform',
      illustration: 'data',
      intro: 'Materials describing an Oracle data model, its tables, relationships, and data representation.',
      tasks: [
        'Explore database objects.',
        'Describe tables and their relationships.',
        'Organize information in a data dictionary.',
        'Review data structures used for OLAP.',
      ],
      plain: 'I create a data map that explains which objects exist and how they are connected.',
      status: 'Open project',
    },
    {
      number: '08',
      title: 'QuietGridLabs C4 Editor',
      subtitle: 'Architecture diagram editor',
      url: 'https://ekatmoz88-alt.github.io/quietgridlabs-c4-editor/',
      repoUrl: 'https://github.com/ekatmoz88-alt/quietgridlabs-c4-editor',
      illustration: 'c4',
      intro: 'A tool for visualizing system components and their relationships through C4 levels.',
      tasks: [
        'Place system elements on a diagram.',
        'Show relationships and interaction directions.',
        'Separate system views by C4 level.',
        'Use diagrams to explain system structure.',
      ],
      plain: 'I make it easier to see a system as a whole and understand how its parts are connected.',
      status: 'Open editor',
    },
    {
      number: '09',
      title: 'Network Documentation & Scheduling',
      subtitle: 'Topology, packet transfer, and time slots',
      url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/',
      repoUrl: 'https://github.com/ekatmoz88-alt/network-schedule-docs',
      illustration: 'network',
      intro: 'Technical materials on network topology, packet transfer, and communication scheduling.',
      tasks: [
        'Document SpaceWire and Ethernet topology.',
        'Review packet transfer and wormhole routing.',
        'Investigate conditions that can cause deadlock.',
        'Review time-slot allocation and conflicts.',
      ],
      plain: 'I explain how messages travel through a network and why transmission order matters.',
      status: 'Open documentation',
    },
    {
      number: '10',
      title: 'Film Optics Analyzer',
      subtitle: 'Thin-film optical calculations',
      url: 'https://github.com/ekatmoz88-alt/film-optics-analyzer/releases/tag/v1.0.0',
      repoUrl: 'https://github.com/ekatmoz88-alt/film-optics-analyzer',
      illustration: 'optics',
      intro: 'An MIT-licensed open-source Python application for calculating optical properties of multilayer thin-film structures.',
      tasks: [
        'Process FilmMgr project files in .dan format.',
        'Calculate spectral reflectance, transmittance, and absorption.',
        'Compare results with reference examples.',
        'Provide a Python distribution and a graphical application.',
      ],
      plain: 'The program calculates how much light is reflected, transmitted, and absorbed by the layers.',
      status: 'Download release v1.0.0',
    },
  ],
};

const COPY = {
  ru: {
    eyebrow: 'ПОРТФОЛИО · ИССЛЕДОВАНИЕ И ПРОВЕРКА',
    title: 'От технической документации — к проверке AI-workflow',
    intro: 'Исследую программные системы, проверяю AI-сгенерированные утверждения, документацию и схемы по исходному коду и другим доступным доказательствам.',
    projects: 'Проекты и практические исследования',
    count: 'От проверки отдельных утверждений до анализа целого рабочего процесса',
    tasks: 'Что сделано и проверено',
    plain: 'Простыми словами',
    open: 'Открыть проект',
    repository: 'Репозиторий GitHub',
    closingTitle: 'Главный принцип работы',
    closing: 'Не принимать правдоподобный ответ за доказанный факт. Сверять результат с источниками, показывать ограничения и не заполнять пробелы догадками.',
    live: 'Открыть проект',
  },
  en: {
    eyebrow: 'PORTFOLIO · INVESTIGATION & VALIDATION',
    title: 'From technical documentation to AI workflow validation',
    intro: 'I investigate software systems and validate AI-generated claims, documentation, and diagrams against source code and other available evidence.',
    projects: 'Projects and practical investigations',
    count: 'From individual claim checks to end-to-end workflow analysis',
    tasks: 'Work completed and checked',
    plain: 'In simple terms',
    open: 'Open project',
    repository: 'GitHub repository',
    closingTitle: 'Working principle',
    closing: 'Do not treat a plausible answer as a proven fact. Check results against sources, state limitations, and never fill evidence gaps with guesses.',
    live: 'Open project',
  },
};

function ProjectIllustration({ type, alt }) {
  const blocks = {
    verify: ['AI CLAIM', 'SOURCE', 'RULES', 'RESULT'],
    agents: ['ANALYST', 'ARCHITECT', 'WRITER', 'QA'],
    architecture: ['CODE', 'COMPONENTS', 'RELATIONS', 'DIAGRAM'],
    api: ['CLIENT', 'API', 'SERVICE', 'DATA'],
    soap: ['CLIENT', 'WSDL', 'SOAP', 'TYPES'],
    territory: ['SYSTEM', 'MODULES', 'WORKSTATION', 'DATA'],
    data: ['TABLES', 'KEYS', 'RELATIONS', 'CATALOG'],
    c4: ['CONTEXT', 'CONTAINER', 'COMPONENT', 'CODE'],
    network: ['NODE A', 'SWITCH', 'NODE B', 'PACKETS'],
    optics: ['LAYER 1', 'LAYER 2', 'LAYER 3', 'LIGHT'],
  };
  const labels = blocks[type] || blocks.architecture;

  return (
    <svg viewBox="0 0 640 360" role="img" aria-label={alt}>
      <defs>
        <linearGradient id="showcase-bg" x2="0" y2="1">
          <stop offset="0" stopColor="#f8f4ec" />
          <stop offset="1" stopColor="#e6edf0" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#showcase-bg)" />
      <path d="M110 180 H530" stroke="#9aa9ad" strokeWidth="9" strokeLinecap="round" />
      {labels.map((label, index) => {
        const x = 42 + index * 150;
        const colors = ['#b65e45', '#397a91', '#668c70', '#c18b3b'];
        return (
          <g key={label}>
            <rect x={x} y="112" width="126" height="136" rx="12" fill={colors[index]} stroke="#263746" strokeWidth="3" />
            <rect x={x + 14} y="96" width="28" height="20" rx="7" fill={colors[index]} stroke="#263746" strokeWidth="2" />
            <rect x={x + 84} y="96" width="28" height="20" rx="7" fill={colors[index]} stroke="#263746" strokeWidth="2" />
            <text x={x + 63} y="187" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">{label}</text>
            <circle cx={x + 63} cy="222" r="5" fill="#fff" opacity=".8" />
          </g>
        );
      })}
      <text x="320" y="48" textAnchor="middle" fill="#344653" fontSize="14" fontWeight="900" letterSpacing="2">
        INVESTIGATE · TRACE · VERIFY
      </text>
    </svg>
  );
}

export default function PortfolioShowcase() {
  const [language, setLanguage] = useState('ru');
  const copy = COPY[language];
  const projects = PROJECTS[language];

  return (
    <section className="lego-portfolio" aria-labelledby="lego-portfolio-title">
      <div className="lego-portfolio-heading">
        <div>
          <p className="lego-eyebrow">{copy.eyebrow}</p>
          <h2 id="lego-portfolio-title">{copy.title}</h2>
          <p className="lego-intro">{copy.intro}</p>
        </div>
        <div className="lego-language-switch" role="group" aria-label="Portfolio language">
          <button type="button" className={language === 'ru' ? 'active' : ''} aria-pressed={language === 'ru'} onClick={() => setLanguage('ru')}>RU</button>
          <button type="button" className={language === 'en' ? 'active' : ''} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
        </div>
      </div>

      <div className="lego-section-title">
        <h3>{copy.projects}</h3>
        <p>{copy.count}</p>
      </div>

      <div className="lego-project-grid">
        {projects.map((project) => (
          <article className="lego-project-card" key={project.number}>
            <div className="lego-project-image">
              <ProjectIllustration type={project.illustration} alt={project.alt || project.title} />
              <span>{project.number}</span>
            </div>
            <div className="lego-project-content">
              <h4>
                {project.url ? (
                  <a href={project.url} target={project.url.startsWith('./') ? undefined : '_blank'} rel={project.url.startsWith('./') ? undefined : 'noopener noreferrer'}>
                    {project.title} ↗
                  </a>
                ) : project.title}
              </h4>
              <h5>{project.subtitle}</h5>
              <p className="lego-project-intro">{project.intro}</p>
              <h6>{copy.tasks}</h6>
              <ul>{project.tasks.map((task) => <li key={task}>{task}</li>)}</ul>
              <div className="lego-plain">
                <span>{copy.plain}</span>
                <p>{project.plain}</p>
              </div>
              {project.url ? (
                <a className="lego-project-link" href={project.url} target={project.url.startsWith('./') ? undefined : '_blank'} rel={project.url.startsWith('./') ? undefined : 'noopener noreferrer'}>
                  {project.status || copy.open} ↗
                </a>
              ) : (
                <span className="lego-project-link lego-project-status">{project.status}</span>
              )}
              {project.repoUrl && (
                <a className="lego-project-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  {copy.repository} ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="lego-closing">
        <h3>{copy.closingTitle}</h3>
        <p>{copy.closing}</p>
      </div>
    </section>
  );
}
