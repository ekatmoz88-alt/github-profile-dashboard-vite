import { useState } from 'react';
import './PortfolioShowcase.css';

const PROJECTS = {
  ru: [
    {
      number: '01',
      title: 'Документация API и анализ интеграций',
      url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
      repoUrl: 'https://github.com/ekatmoz88-alt/api-docs-portfolio-v2',
      subtitle: 'Контракты REST и SOAP, структура запросов и ответов',
      illustration: 'api-exchange',
      alt: 'Два набора LEGO, соединённые для обмена деталями',
      intro: 'Документирование интерфейсов REST и SOAP, структуры запросов и ответов, а также правил обмена данными между системами.',
      tasks: ['Описываю правила взаимодействия API.', 'Проверяю структуру запросов и ответов.', 'Сверяю описание API с контрактами и примерами.', 'Описываю сценарии обмена информацией.'],
      plain: 'Объясняю, как соединить две программы, чтобы они правильно обменивались данными.',
    },
    {
      number: '02',
      title: 'Oracle Global11: модель данных',
      url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/',
      repoUrl: 'https://github.com/ekatmoz88-alt/global11-demo-data-platform',
      subtitle: 'Структура базы данных и связи между объектами',
      illustration: 'data-organizer',
      alt: 'Отсортированные детали LEGO в органайзере',
      intro: 'Анализ структуры Oracle, таблиц, связей, словаря данных и представлений для OLAP.',
      tasks: ['Изучаю структуру базы данных Oracle.', 'Описываю таблицы и связи между ними.', 'Составляю словарь данных.', 'Разбираю структуру данных для OLAP.'],
      plain: 'Создаю каталог данных, по которому можно понять состав базы и связи между её элементами.',
    },
    {
      number: '03',
      title: 'Комплекс обработки документов',
      url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      subtitle: 'Как устроена большая система',
      illustration: 'territory-city',
      alt: 'Город из LEGO с соединёнными зданиями и дорогами',
      intro: 'Большой город LEGO состоит из зданий, дорог, станций и других элементов. Так же устроено ППО «Территория»: его компоненты выполняют разные задачи и взаимодействуют между собой. АРМ «Дешифратор» рассматривается отдельно — это автономное рабочее место со своей логикой и локальным хранением данных',
      tasks: ['Изучаю структуру ППО «Территория» и границы его подсистем.', 'Анализирую структуры данных Oracle и таблицы CORE_*.', 'Описываю взаимодействие компонентов и SOAP-интерфейсы.', 'Отдельно рассматриваю АРМ «Дешифратор», его собственную логику, локальное хранение данных и работу с электронными досье.'],
      plain: 'Показываю, из каких частей состоит ППО «Территория», как взаимодействуют его компоненты и как отдельно устроено АРМ «Дешифратор»',
    },
    {
      number: '04',
      title: 'Исследование архитектуры программных систем',
      url: './architecture-case-studies.html',
      subtitle: 'Анализ компонентов и связей по исходному коду',
      illustration: 'architecture-models',
      alt: 'Несколько архитектурных моделей LEGO',
      intro: 'Исследование структуры программных систем, связей между компонентами и подтверждение архитектурных выводов по исходному коду.',
      tasks: ['Изучаю структуру программных систем.', 'Разбираю связи между компонентами.', 'Создаю архитектурные схемы.', 'Описываю принципы работы систем.'],
      plain: 'Исследую архитектуру существующих программных систем и наглядно показываю, как они устроены',
    },
    {
      number: '05',
      title: 'Документация сетевого планировщика',
      url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/',
      repoUrl: 'https://github.com/ekatmoz88-alt/network-schedule-docs',
      subtitle: 'Как устроена сеть: узлы, маршруты и передача пакетов',
      illustration: 'network',
      alt: 'LEGO-сеть: узлы соединены каналами с центральным коммутатором, по каналам передаются пакеты',
      intro: 'Анализ сетевой топологии, передачи пакетов, маршрутизации, временных слотов и условий возникновения конфликтов.',
      tasks: ['Описываю топологию SpaceWire и Ethernet.', 'Разбираю передачу пакетов и wormhole routing.', 'Анализирую условия возникновения deadlock.', 'Проверяю распределение и конфликты временных слотов.'],
      plain: 'Показываю, как сетевые узлы обмениваются пакетами через коммутатор и как распределение временных слотов влияет на передачу данных и возникновение конфликтов',
    },
    {
      number: '06',
      title: 'QuietGridLabs C4 Editor',
      url: 'https://ekatmoz88-alt.github.io/quietgridlabs-c4-editor/',
      repoUrl: 'https://github.com/ekatmoz88-alt/quietgridlabs-c4-editor',
      subtitle: 'Редактор архитектурных схем C4',
      illustration: 'ducks',
      alt: 'Жёлтые LEGO-утята соединены линиями и стрелками, показывающими связи между элементами архитектуры',
      intro: 'Визуальное построение архитектурных схем: размещение компонентов, описание связей и представление системы на уровнях C4.',
      tasks: ['Размещаю элементы архитектуры как отдельные блоки.', 'Показываю связи и направления взаимодействия.', 'Использую уровни C4 для разных видов схем.', 'Делаю сложную структуру понятной с первого взгляда.'],
      plain: 'Показываю, из каких элементов состоит система, за что они отвечают и как взаимодействуют друг с другом',
    },
    {
      number: '07',
      title: 'UMMS SOAP Reference',
      url: 'https://umms-soap-reference.vercel.app/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      subtitle: 'Как устроен исторический SOAP-интерфейс UMMS',
      illustration: 'api-exchange',
      alt: 'Схема обмена данными между SOAP-клиентом и сервисом',
      intro: 'Исследую исторический .NET SOAP-прокси UMMS, разбираю доступные операции и оформляю подтверждённые сведения в отдельный справочник',
      tasks: ['Разобрала девять операций SOAP-клиента в сгенерированном прокси', 'Подтвердила наличие отдельной операции getCountryDictionary и типа dictionary', 'Отделила поля-маркеры моделей от самостоятельно подтверждённых справочников', 'Проверила компиляцию и создание клиента на .NET 8 с локальным тестовым endpoint. Вызов реального сервиса UMMS не подтверждён'],
      plain: 'Показываю, какие операции SOAP обнаружены, что известно об их контрактах и какие сведения пока не подтверждены',
    },
    {
      number: '08',
      title: 'Agentic AI Workbench: мультиагентный прототип',
      repoUrl: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench',
      subtitle: 'Последовательная работа специализированных ИИ-агентов',
      illustration: 'agent-workbench',
      alt: 'LEGO-блоки Analyst, Architect, Developer, Technical Writer и QA соединены в команду AI-агентов',
      intro: 'Прототип объединяет пять специализированных агентов для анализа задачи, проектирования решения, подготовки плана, документации и проверки.',
      tasks: ['Реализованы пять специализированных агентов: Analyst, Architect, Developer, Technical Writer и QA', 'Поддерживаются детерминированный демонстрационный режим, локальная модель Ollama и удалённые LLM API', 'Типизированные результаты передаются между этапами рабочего процесса', 'AI Evaluation Lab оценивает ответы на тестовые задания. Автоматическая оценка помогает выявлять проблемы, но не заменяет ручную проверку'],
      plain: 'Это работающий прототип команды ИИ-агентов. Он последовательно выполняет этапы задачи и проверяет подготовленные результаты',
      status: 'Прототип реализован · в разработке',
    },
    {
      number: '09',
      title: 'Film Optics Analyzer: анализ оптики плёнок',
      url: 'https://github.com/ekatmoz88-alt/film-optics-analyzer/releases/tag/v1.0.0',
      repoUrl: 'https://github.com/ekatmoz88-alt/film-optics-analyzer',
      urlLabel: 'Скачать программу (v1.0.0)',
      subtitle: 'Расчёт оптических характеристик многослойных тонких плёнок',
      illustration: 'optics',
      alt: 'Свет проходит через несколько тонких оптических слоёв',
      intro: 'Бесплатное open-source Python-приложение (MIT) для расчёта оптических характеристик многослойных тонкоплёночных структур. Проект включает обработку файлов FilmMgr и настольное графическое приложение.',
      tasks: ['Читаю и разбираю файлы проектов FilmMgr в формате .dan', 'Рассчитываю спектральные коэффициенты отражения R, пропускания T и поглощения A', 'Сравниваю результаты с контрольным примером для регрессионной проверки', 'Публикую Python-дистрибутивы и отдельные сборки GUI для Linux и Windows.'],
      plain: 'Программа рассчитывает, какая часть света отражается от многослойной структуры, проходит через неё и поглощается в её слоях.',
    },
    {
      number: '10',
      title: 'AI Claim Verification',
      repoUrl: 'https://github.com/ekatmoz88-alt/ai-claim-verification',
      subtitle: 'Проверка технических утверждений, созданных ИИ',
      illustration: 'claim-verification',
      alt: 'LEGO-схема: утверждение ИИ проверяется по коду, конфигурации и CI, затем проходит контроль публикации',
      intro: 'Python CLI проверяет готовые структурированные записи об утверждениях и доказательствах: валидирует JSON Schema, локальные Git-якоря и правила ACV-METHOD 2.0.',
      tasks: ['Проверяю структуру входных данных по JSON Schema.', 'Сверяю Git-якоря с commit, blob, диапазоном строк и SHA-256 строк.', 'Применяю детерминированные инварианты и формирую verification_status и publication_allowed.', 'В репозитории CI запускает тесты и проверку fixture; сам инструмент не вызывает LLM, не загружает внешние URL и не публикует данные в GitHub.'],
      plain: 'Инструмент проверяет предоставленную запись и формирует результат. Он не генерирует утверждения и не выполняет публикацию.',
      status: 'Python CLI · без вызова LLM и публикации в GitHub',
    },
    {
      number: '11',
      title: 'UMMS Local SOAP Stand: локальный стенд SOAP',
      url: 'https://umms-local-stand.vercel.app/',
      urlLabel: 'Открыть стенд',
      repoUrl: 'https://github.com/ekatmoz88-alt/umms-local-stand',
      subtitle: 'Восстановление контракта и проверка SOAP-клиента',
      illustration: 'api-exchange',
      alt: 'Обмен SOAP-сообщениями между C#-клиентом и локальной тестовой заглушкой',
      intro: 'Восстановила описание исторического SOAP-интерфейса по C#-прокси и собрала локальный mock-стенд для проверки взаимодействия клиента с заглушкой.',
      tasks: ['Восстановила 9 legacy-операций по доступному C# SOAP-прокси.', 'Реализовала в Python mock три операции: searchPersonFile, processS3 и rollbackS3.', 'Добавила три Python-теста для проверки структуры запроса и обработки rollbackS3. Отдельные тесты для searchPersonFile и processS3 не заявляются.', 'Полная XSD-валидация не реализована; совместимость с настоящим сервером UMMS не подтверждена.'],
      plain: 'Разделяю девять операций, найденных в C#-прокси, и три операции локального mock. Три Python-теста проверяют только выбранные сценарии rollbackS3.',
      status: '3 mock operations · 3 rollbackS3 tests',
    }
  ],
  en: [
    {
      number: '01',
      title: 'API Documentation & Integration Analysis',
      url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
      repoUrl: 'https://github.com/ekatmoz88-alt/api-docs-portfolio-v2',
      subtitle: 'REST & SOAP contracts, schemas, and validation',
      illustration: 'api-exchange',
      alt: 'Two LEGO sets connected to exchange parts',
      intro: 'Documentation and analysis of REST and SOAP interfaces, request and response structures, and integration rules.',
      tasks: ['Describe API interaction rules.', 'Review request and response structures.', 'Compare API documentation with contracts and examples.', 'Document information-exchange scenarios.'],
      plain: 'I explain how to connect two applications so they can exchange data correctly.',
    },
    {
      number: '02',
      title: 'Oracle Global11',
      url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/',
      repoUrl: 'https://github.com/ekatmoz88-alt/global11-demo-data-platform',
      subtitle: 'Relational data model, data dictionary, and OLAP',
      illustration: 'data-organizer',
      alt: 'LEGO bricks sorted in an organizer',
      intro: 'Analysis of Oracle 11g schemas, dimensional modeling in Data Modeler, and DMRS metadata catalogues.',
      tasks: ['Explore the Oracle database structure.', 'Document tables and relationships.', 'Build a data dictionary.', 'Analyze data structures for OLAP.'],
      plain: 'I create a data catalogue that explains what the database contains and how its elements are related.',
    },
    {
      number: '03',
      title: 'Document Processing Complex',
      url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      subtitle: 'Multi-contour system architecture and data exchange',
      illustration: 'territory-city',
      alt: 'Connected LEGO city with buildings and roads',
      intro: 'A large LEGO city consists of buildings, roads, stations, and connected districts. The PPO Territory system and the standalone ARM Deshifrator have distinct responsibilities and runtime boundaries while exchanging data under defined rules.',
      tasks: ['Define subsystem responsibilities and runtime boundaries.', 'Analyze component relationships and exchange formats.', 'Investigate database structures and table dictionaries.', 'Document system interactions and SOAP interfaces.', 'Separately investigate ARM Deshifrator, including its own logic, local data storage, and dossier workflows.'],
      plain: 'I show how the PPO Territory system is structured, how its components interact, and how the standalone ARM Deshifrator works.',
    },
    {
      number: '04',
      title: 'Architecture Case Studies',
      url: './architecture-case-studies.html',
      subtitle: 'Source-based architecture and protocol analysis',
      illustration: 'architecture-models',
      alt: 'Several LEGO architecture models',
      intro: 'Investigation of software structure and component relationships, with architecture findings checked against available source code.',
      tasks: ['Study software system structures.', 'Analyze relationships between components.', 'Create architecture diagrams.', 'Describe how systems work.'],
      plain: 'I examine existing system architectures and show how they are structured.',
    },
    {
      number: '05',
      title: 'Network Schedule & Technical Documentation',
      url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/',
      repoUrl: 'https://github.com/ekatmoz88-alt/network-schedule-docs',
      subtitle: 'Logical network topology and time-slot routing',
      illustration: 'network',
      alt: 'LEGO network: nodes connected through channels to a central switch, with packets in transit',
      intro: 'Imagine a LEGO city where computers are little houses, cables are roads, and messages are tiny cars. I show how to connect the parts of the network and guide messages so they reach the right place without getting in each other’s way.',
      tasks: ['Document SpaceWire and Ethernet topology.', 'Explain packet transfer and wormhole routing.', 'Analyze conditions that can cause deadlock.', 'Review time-slot allocation and conflicts.'],
      plain: 'I show how network nodes exchange packets through a switch and how scheduling helps prevent blocking.',
    },
    {
      number: '06',
      title: 'QuietGridLabs C4 Editor',
      url: 'https://ekatmoz88-alt.github.io/quietgridlabs-c4-editor/',
      repoUrl: 'https://github.com/ekatmoz88-alt/quietgridlabs-c4-editor',
      subtitle: 'How ducklings help visualize system relationships',
      illustration: 'ducks',
      alt: 'Yellow LEGO ducklings connected by lines and arrows that show architecture relationships',
      intro: 'Imagine each duckling as one part of a system. Each has its own role, but the parts are connected: one passes information to another, and together they perform a larger task.',
      tasks: ['Place architecture elements as separate building blocks.', 'Show relationships and directions of interaction.', 'Use C4 levels for different diagram views.', 'Make complex structures easy to understand at a glance.'],
      plain: 'I show which parts make up a system, what each part does, and how they work together.',
    },
    {
      number: '07',
      title: 'UMMS SOAP Reference',
      url: 'https://umms-soap-reference.vercel.app/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      subtitle: 'Understanding a legacy SOAP interface',
      illustration: 'api-exchange',
      alt: 'Diagram of data exchange between a SOAP client and service',
      intro: 'I investigate the legacy UMMS .NET SOAP client proxy, map its available operations, and document the findings in a focused reference catalogue.',
      tasks: ['Reviewed 9 SOAP operations in the generated proxy.', 'Confirmed the getCountryDictionary operation and dictionary type.', 'Separated model fields from independently confirmed dictionaries.', 'Verified .NET 8 client compilation and instantiation against a local test endpoint; a live UMMS call remains unverified.'],
      plain: 'I explain which SOAP operations were identified, what their contracts reveal, and which details remain unverified.',
    },
    {
      number: '08',
      title: 'Agentic AI Workbench',
      repoUrl: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench',
      subtitle: 'How to build a LEGO team of robots that work together',
      illustration: 'agent-workbench',
      alt: 'LEGO blocks representing Analyst, Architect, Developer, Technical Writer and QA agents',
      intro: 'In a LEGO workshop, each robot handles one part of the job. Agentic AI Workbench coordinates five specialist agents that analyze a task, design a solution, prepare an implementation plan, write documentation and review the result.',
      tasks: ['Implements five specialist agents: Analyst, Architect, Developer, Technical Writer and QA.', 'Supports deterministic demo, local Ollama and remote LLM API modes.', 'Passes typed workflow artifacts between agent stages.', 'Includes an AI Evaluation Lab; automated scores provide an initial assessment, not a replacement for human review.'],
      plain: 'This is a working multi-agent prototype. It runs task stages in sequence and reviews the resulting outputs.',
      status: 'Prototype implemented · in development',
    },
    {
      number: '09',
      title: 'Film Optics Analyzer',
      url: 'https://github.com/ekatmoz88-alt/film-optics-analyzer/releases/tag/v1.0.0',
      repoUrl: 'https://github.com/ekatmoz88-alt/film-optics-analyzer',
      urlLabel: 'Download app (v1.0.0)',
      subtitle: 'Optical analysis of multilayer thin films',
      illustration: 'optics',
      alt: 'Light passing through several thin optical layers',
      intro: 'A free, open-source Python application (MIT) for calculating the optical properties of multilayer thin-film structures. The project includes FilmMgr file support and a desktop graphical application.',
      tasks: ['Parse FilmMgr project files in the .dan format.', 'Calculate spectral reflectance (R), transmittance (T), and absorptance (A).', 'Compare results against a reference case for regression testing.', 'Publish Python distributions and standalone GUI builds for Linux and Windows.'],
      plain: 'The application calculates how light is reflected, transmitted, and absorbed by thin-film layers.',
    },
    {
      number: '10',
      title: 'AI Claim Verification',
      repoUrl: 'https://github.com/ekatmoz88-alt/ai-claim-verification',
      subtitle: 'Verification of AI-generated technical claims',
      illustration: 'claim-verification',
      alt: 'LEGO diagram: an AI claim is checked against code, configuration and CI before publication',
      intro: 'A Python CLI that checks structured claim and evidence records against JSON Schema, local Git anchors and ACV-METHOD 2.0 policy rules.',
      tasks: ['Validate input records against JSON Schema.', 'Check Git anchors against commit, blob, line range and line hashes.', 'Apply deterministic invariants and emit verification_status and publication_allowed.', 'The repository CI runs tests and a fixture check; the tool does not call an LLM, fetch external URLs or publish to GitHub.'],
      plain: 'The tool verifies supplied records and emits a result. It does not generate claims or perform publication.',
      status: 'Python CLI · no LLM or GitHub publishing integration',
    },
    {
      number: '11',
      title: 'UMMS Local SOAP Stand',
      url: 'https://github.com/ekatmoz88-alt/umms-local-stand/actions/runs/49795737841',
      urlLabel: 'GitHub Actions result',
      repoUrl: 'https://github.com/ekatmoz88-alt/umms-local-stand',
      subtitle: 'Local SOAP 1.1 testing for a generated C# client proxy',
      illustration: 'api-exchange',
      alt: 'SOAP message exchange between a C# client and a local test mock',
      intro: 'Built a local test stand for the historical UMMS SOAP client without connecting to the production service or using real personal data.',
      tasks: ['Recovered 9 legacy operations from the available generated C# SOAP proxy.', 'Implemented three operations in the Python mock: searchPersonFile, processS3, and rollbackS3.', 'Added three Python tests for the rollbackS3 request structure and handling. Separate tests for searchPersonFile and processS3 are not claimed.', 'Full XSD validation is not implemented, and compatibility with the real UMMS server is not claimed.'],
      plain: 'The project distinguishes the nine operations found in the C# proxy from the three operations implemented in the local mock. The three Python tests cover selected rollbackS3 scenarios.',
      status: '3 mock operations · 3 rollbackS3 tests',
    }
  ],
};

const COPY = {
  ru: {
    eyebrow: 'ПОРТФОЛИО · ИССЛЕДОВАНИЕ · ПРОВЕРКА ДОКУМЕНТАЦИИ',
    title: 'Исследую работу систем и ИИ-агентов. Проверяю решения и результаты.',
    intro: 'Сопоставляю ход выполнения задач, решения, данные и артефакты с исходным кодом, контрактами и результатами проверок. Отделяю подтверждённые факты от предположений.',
    section: 'Практические проекты',

    note: 'В карточках — содержание проектов и выполненные технические задачи.',
    tasks: 'Что сделано в проекте',
    plain: 'Кратко',
    closingTitle: 'Подход к работе',
    closing: 'Поставить задачу → исследовать исходные материалы → проверить логику и связи → сопоставить результат с фактами → исправить ошибки → задокументировать подтверждённый результат.',
  },
  en: {
    eyebrow: 'PORTFOLIO · SYSTEMS ANALYSIS · TECHNICAL WRITING',
    title: 'I investigate AI workflows and software systems.',
    intro: 'I examine task execution, agent decisions, data and artifacts, then verify the results against source code, contracts and test evidence. I distinguish confirmed facts from assumptions.',
    section: 'Practical Projects',

    note: 'LEGO is a visual metaphor. The descriptions below reflect the actual project work.',
    tasks: 'What I do in each project',
    plain: 'In simple terms',
    closingTitle: 'What connects these projects',
    closing: 'Identify system elements → understand each element’s purpose → map relationships → verify behavior → document the result. I investigate how systems are built, analyze their components and connections, verify how they work and create documentation that helps other specialists understand, maintain and extend the software.',
  },
};

function OrdersApiDemo({ language, onClose }) {
  const [operation, setOperation] = useState('list');
  const [orderId, setOrderId] = useState('1001');
  const [status, setStatus] = useState('pending');

  const baseUrl = 'https://ajnslobbgvnsoyezboqa.supabase.co/functions/v1/orders-api';
  const isRu = language === 'ru';
  const path = operation === 'list' ? '/orders?limit=50&offset=0'
    : operation === 'get' ? `/orders/${encodeURIComponent(orderId || '1001')}`
    : '/orders';
  const method = operation === 'create' ? 'POST' : 'GET';
  const body = operation === 'create' ? { status } : null;
  const response = operation === 'list'
    ? [{ id: 1001, status: 'pending', created_at: '2026-11-07T10:30:00Z' }]
    : operation === 'get'
      ? { id: Number(orderId) || 1001, status: 'pending', created_at: '2026-11-07T10:30:00Z' }
      : { id: 1003, status, created_at: '2026-11-07T10:30:00Z' };

  const requestPreview = [
    `${method} ${baseUrl}${path}`,
    'Headers:',
    '  apikey: <SUPABASE_PUBLISHABLE_KEY>',
    '  Authorization: Bearer <SUPABASE_ACCESS_TOKEN>',
    ...(body ? ['  Content-Type: application/json', '', 'Body:', JSON.stringify(body, null, 2)] : []),
  ].join('\n');

  return (
    <section className="orders-api-demo" aria-label={isRu ? 'Интерактивная панель Orders API' : 'Orders API interactive panel'}>
      <div className="orders-api-demo__heading">
        <div>
          <h3>{isRu ? 'Интерактивная панель Orders API' : 'Orders API interactive panel'}</h3>
          <p>{isRu ? 'Соберите пример HTTP-запроса и посмотрите ожидаемый формат ответа.' : 'Build an example HTTP request and inspect the expected response format.'}</p>
        </div>
        <button type="button" onClick={onClose} className="orders-api-demo__close">
          {isRu ? 'Закрыть' : 'Close'} ×
        </button>
      </div>
      <div className="orders-api-demo__controls">
        <label>
          {isRu ? 'Операция' : 'Operation'}
          <select value={operation} onChange={(event) => setOperation(event.target.value)}>
            <option value="list">{isRu ? 'Получить список заказов' : 'List orders'}</option>
            <option value="get">{isRu ? 'Получить заказ по ID' : 'Get order by ID'}</option>
            <option value="create">{isRu ? 'Создать заказ' : 'Create order'}</option>
          </select>
        </label>
        {operation === 'get' && (
          <label>
            ID заказа
            <input type="number" min="1" value={orderId} onChange={(event) => setOrderId(event.target.value)} inputMode="numeric" />
          </label>
        )}
        {operation === 'create' && (
          <label>
            {isRu ? 'Статус заказа' : 'Order status'}
            <select value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="pending">pending</option>
              <option value="shipped">shipped</option>
              <option value="delivered">delivered</option>
            </select>
          </label>
        )}
      </div>
      <div className="orders-api-demo__columns">
        <div>
          <h4>{isRu ? 'Пример запроса' : 'Request preview'}</h4>
          <pre>{requestPreview}</pre>
        </div>
        <div>
          <h4>{isRu ? 'Пример ответа' : 'Example response'}</h4>
          <pre>{JSON.stringify(response, null, 2)}</pre>
        </div>
      </div>
      <p className="orders-api-demo__note">
        {isRu
          ? 'Это безопасный просмотр примера: запрос на сервер не отправляется. Для реального вызова нужны ключ Supabase и токен авторизации.'
          : 'This is a safe preview: no request is sent to the server. A Supabase API key and an authentication token are required for a live call.'}
      </p>
      <a href="https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/" target="_blank" rel="noopener noreferrer">
        {isRu ? 'Открыть полную документацию API ↗' : 'Open full API documentation ↗'}
      </a>
    </section>
  );
}


function FilmOpticsBrowserDemo({ language, onClose }) {
  const isRu = language === 'ru';
  return (
    <section className="browser-demo-panel" aria-label={isRu ? 'Пример расчёта Film Optics Analyzer' : 'Film Optics Analyzer sample calculation'}>
      <div className="browser-demo-panel__heading">
        <div>
          <h3>{isRu ? 'Пример расчёта оптического покрытия' : 'Optical coating calculation example'}</h3>
          <p>{isRu ? 'Это просмотр готового примера из проекта, а не запуск Python-программы в браузере.' : 'This displays a saved project example; it does not run the Python application in the browser.'}</p>
        </div>
        <button type="button" onClick={onClose}>{isRu ? 'Закрыть' : 'Close'} ×</button>
      </div>
      <div className="browser-demo-panel__body">
        <div className="browser-demo-panel__metrics">
          <div><strong>5</strong><span>{isRu ? 'слоёв' : 'layers'}</span></div>
          <div><strong>100</strong><span>{isRu ? 'точек расчёта' : 'calculation points'}</span></div>
          <div><strong>2–8 мкм</strong><span>{isRu ? 'диапазон' : 'range'}</span></div>
        </div>
        <svg viewBox="0 0 640 230" role="img" aria-label={isRu ? 'Иллюстрация диапазонов отражения и пропускания' : 'Illustration of reflectance and transmittance ranges'}>
          <rect x="48" y="16" width="560" height="170" rx="8" fill="#eef3f7" />
          {[0,1,2,3].map((n) => <line key={n} x1="70" x2="590" y1={45+n*42} y2={45+n*42} stroke="#c5d0da" strokeDasharray="4 5" />)}
          <path d="M75 77 C150 65 190 96 260 82 S380 70 440 86 S530 66 585 78" fill="none" stroke="#2476b9" strokeWidth="5" strokeLinecap="round"/>
          <path d="M75 132 C150 145 190 116 260 128 S380 145 440 125 S530 145 585 132" fill="none" stroke="#249879" strokeWidth="5" strokeLinecap="round"/>
          <text x="70" y="211" fill="currentColor" fontSize="13">2 мкм</text><text x="590" y="211" textAnchor="end" fill="currentColor" fontSize="13">8 мкм</text>
        </svg>
        <div className="browser-demo-panel__legend"><span>R: 47.30–53.14%</span><span>T: 43.12–52.31%</span><span>A: 0.19–5.40%</span></div>
        <p>{isRu ? 'Числа взяты из сохранённого отчёта examples/cases/a05/report.md. Кривые на схеме иллюстративные, не являются точным графиком из CSV.' : 'Values are taken from examples/cases/a05/report.md. The curves are illustrative, not the exact CSV plot.'}</p>
      </div>
    </section>
  );
}

function ClaimSchemaBrowserDemo({ language, onClose }) {
  const isRu = language === 'ru';
  const [active, setActive] = useState('claim');
  const sections = {
    claim: { title: isRu ? '1. Утверждение' : '1. Claim', body: isRu ? 'Текст утверждения, тип и исходный предлагаемый статус.' : 'Claim text, type, and proposed status.' },
    evidence: { title: isRu ? '2. Доказательства' : '2. Evidence', body: isRu ? 'Ссылки на код, конфигурацию, тесты или CI: файл, commit, строки и контрольные хеши.' : 'References to code, configuration, tests, or CI: file, commit, lines, and hashes.' },
    verification: { title: isRu ? '3. Проверка' : '3. Verification', body: isRu ? 'Результат проверки, применённый метод и список того, что осталось неизвестным.' : 'Check result, method used, and a list of what remains unknown.' },
    result: { title: isRu ? '4. Итог' : '4. Result', body: isRu ? 'verification_status, policy_flags и publication_allowed. Это решение правил, а не автоматическая публикация.' : 'verification_status, policy_flags, and publication_allowed. This is a policy result, not automatic publication.' }
  };
  return (
    <section className="browser-demo-panel" aria-label={isRu ? 'Схема проверки утверждений' : 'Claim verification schema'}>
      <div className="browser-demo-panel__heading">
        <div>
          <h3>{isRu ? 'Как проверяется утверждение ИИ' : 'How an AI claim is verified'}</h3>
          <p>{isRu ? 'Выберите этап, чтобы посмотреть его роль в процессе.' : 'Select a stage to see its role in the process.'}</p>
        </div>
        <button type="button" onClick={onClose}>{isRu ? 'Закрыть' : 'Close'} ×</button>
      </div>
      <div className="claim-schema-demo__steps">
        {Object.entries(sections).map(([key, item]) => (
          <button type="button" key={key} className={active === key ? 'is-active' : ''} onClick={() => setActive(key)}>{item.title}</button>
        ))}
      </div>
      <div className="claim-schema-demo__detail">
        <strong>{sections[active].title}</strong>
        <p>{sections[active].body}</p>
      </div>
      <p className="browser-demo-panel__note">{isRu ? 'Инструмент принимает готовые записи и проверяет их. Он не вызывает LLM и не публикует результат.' : 'The tool validates supplied records. It does not call an LLM or publish results.'}</p>
    </section>
  );
}

export default function PortfolioShowcase() {
  const [language, setLanguage] = useState('ru');
  const [showOrdersDemo, setShowOrdersDemo] = useState(false);
  const [showFilmDemo, setShowFilmDemo] = useState(false);
  const [showClaimSchema, setShowClaimSchema] = useState(false);
  const copy = COPY[language];

  return (
    <section className="lego-portfolio" aria-labelledby="lego-portfolio-title">
      <div className="lego-portfolio-heading">
        <div>
          <p className="lego-eyebrow">{copy.eyebrow}</p>
          <h2 id="lego-portfolio-title">{copy.title}</h2>
          <p className="lego-intro">{copy.intro}</p>
        </div>
        <div className="lego-language-switch" aria-label="Portfolio language">
          <button
            type="button"
            onClick={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
            aria-label={language === 'ru' ? 'Switch to English' : 'Переключить на русский'}
          >
            {language === 'ru' ? 'RU / EN' : 'EN / RU'}
          </button>
        </div>
      </div>

      <div className="lego-section-title">
        <h3>{copy.section}</h3>
        <p>{copy.note}</p>
      </div>

      <div className="lego-project-grid">
        {PROJECTS[language].map((project) => (
          <article
            className={project.action ? 'lego-project-card is-action' : project.url ? 'lego-project-card' : 'lego-project-card is-concept'}
            key={project.number}
            tabIndex={project.url ? 0 : -1}
            role={project.url ? 'link' : undefined}
            aria-label={project.url ? `Open live project: ${project.title}` : project.title}

            onClick={(event) => {
              if (!project.url || event.target.closest('a, button')) return;
              window.open(project.url, '_blank', 'noopener,noreferrer');
            }}
            onKeyDown={(event) => {
              if (!project.url || event.target !== event.currentTarget) return;
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                window.open(project.url, '_blank', 'noopener,noreferrer');
              }
            }}
          >
            <div className="lego-project-image">
              {project.illustration === 'optical-coating' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <defs>
                    <pattern id="optical-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#d5c9b9" /></pattern>
                    <linearGradient id="optical-bg" x2="0" y2="1"><stop offset="0" stopColor="#f4f8ff"/><stop offset="1" stopColor="#dce8f4"/></linearGradient>
                  </defs>
                  <rect width="640" height="360" fill="url(#optical-bg)"/>
                  <rect width="640" height="360" fill="url(#optical-grid)"/>
                  <path d="M75 85 L210 155" stroke="#f4b942" strokeWidth="9" strokeLinecap="round"/>
                  <path d="M75 85 L210 155" stroke="#fff1b8" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M210 155 L330 155 L430 95" fill="none" stroke="#e6a23c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M210 155 L330 155 L430 95" fill="none" stroke="#fff2c6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <g stroke="#35465c" strokeWidth="2">
                    <rect x="95" y="235" width="450" height="58" rx="8" fill="#526b83"/>
                    <rect x="125" y="208" width="390" height="27" rx="5" fill="#e0a52e"/>
                    <rect x="155" y="180" width="330" height="28" rx="5" fill="#2f9b83"/>
                    <rect x="185" y="151" width="270" height="29" rx="5" fill="#3978c6"/>
                    <g fill="#f7d36b" stroke="#9d7421">
                      <circle cx="150" cy="208" r="7"/><circle cx="195" cy="208" r="7"/><circle cx="240" cy="208" r="7"/><circle cx="285" cy="208" r="7"/><circle cx="330" cy="208" r="7"/><circle cx="375" cy="208" r="7"/><circle cx="420" cy="208" r="7"/><circle cx="465" cy="208" r="7"/>
                    </g>
                    <g fill="#65c6ae" stroke="#267b69">
                      <circle cx="185" cy="180" r="7"/><circle cx="230" cy="180" r="7"/><circle cx="275" cy="180" r="7"/><circle cx="320" cy="180" r="7"/><circle cx="365" cy="180" r="7"/><circle cx="410" cy="180" r="7"/>
                    </g>
                    <g fill="#8bb8f0" stroke="#3268a8">
                      <circle cx="215" cy="151" r="7"/><circle cx="260" cy="151" r="7"/><circle cx="305" cy="151" r="7"/><circle cx="350" cy="151" r="7"/><circle cx="395" cy="151" r="7"/>
                    </g>
                  </g>
                  <g fill="#26394d" fontSize="13" fontWeight="900">
                    <text x="320" y="324" textAnchor="middle">SUBSTRATE · LAYER 1 · LAYER 2 · LAYER 3</text>
                    <text x="320" y="35" textAnchor="middle" letterSpacing="1">THIN-FILM OPTICAL COATING</text>
                  </g>
                  <path d="M450 95 L490 65" stroke="#e6a23c" strokeWidth="3" strokeDasharray="6 5"/>
                  <path d="M490 65 L510 67 L500 83" fill="none" stroke="#e6a23c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : project.illustration === 'claim-verification' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#eef3f8"/>
                  <g stroke="#34495e" strokeWidth="3">
                    <rect x="205" y="28" width="230" height="72" rx="12" fill="#394f83"/>
                    <rect x="225" y="15" width="42" height="18" rx="7" fill="#6f86bd"/><rect x="373" y="15" width="42" height="18" rx="7" fill="#6f86bd"/>
                    <text x="320" y="72" textAnchor="middle" fill="#fff" stroke="none" fontSize="18" fontWeight="900">AI CLAIM</text>
                    <path d="M320 100 V145 M110 145 H530 M110 145 V190 M320 145 V190 M530 145 V190" fill="none" stroke="#546e7a" strokeWidth="7" strokeLinecap="round"/>
                    <g transform="translate(30 190)">
                      <rect width="160" height="92" rx="10" fill="#287c69"/><rect x="15" y="-12" width="34" height="17" rx="6" fill="#59aa91"/><rect x="111" y="-12" width="34" height="17" rx="6" fill="#59aa91"/>
                      <text x="80" y="52" textAnchor="middle" fill="#fff" stroke="none" fontSize="17" fontWeight="900">SOURCE</text>
                      <text x="80" y="73" textAnchor="middle" fill="#e1f3ed" stroke="none" fontSize="11">CODE</text>
                    </g>
                    <g transform="translate(240 190)">
                      <rect width="160" height="92" rx="10" fill="#d69a2d"/><rect x="15" y="-12" width="34" height="17" rx="6" fill="#efc45d"/><rect x="111" y="-12" width="34" height="17" rx="6" fill="#efc45d"/>
                      <text x="80" y="52" textAnchor="middle" fill="#382b12" stroke="none" fontSize="16" fontWeight="900">CONFIG</text>
                      <text x="80" y="73" textAnchor="middle" fill="#382b12" stroke="none" fontSize="11">EVIDENCE</text>
                    </g>
                    <g transform="translate(450 190)">
                      <rect width="160" height="92" rx="10" fill="#6c5a9e"/><rect x="15" y="-12" width="34" height="17" rx="6" fill="#9787c2"/><rect x="111" y="-12" width="34" height="17" rx="6" fill="#9787c2"/>
                      <text x="80" y="52" textAnchor="middle" fill="#fff" stroke="none" fontSize="17" fontWeight="900">CI</text>
                      <text x="80" y="73" textAnchor="middle" fill="#eee9fa" stroke="none" fontSize="11">RESULTS</text>
                    </g>
                    <path d="M110 282 V310 H530 V282 M320 310 V326" fill="none" stroke="#546e7a" strokeWidth="7" strokeLinecap="round"/>
                    <rect x="205" y="326" width="230" height="27" rx="8" fill="#263f75" stroke="#34495e"/>
                    <text x="320" y="345" textAnchor="middle" fill="#fff" stroke="none" fontSize="12" fontWeight="900">PUBLICATION GATE</text>
                  </g>
                </svg>
              ) : project.illustration === 'agent-workbench' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#eaf0fb"/>
                  <path d="M320 135 L320 185 M155 185 L485 185 M155 185 L155 225 M320 185 L320 225 M485 185 L485 225" fill="none" stroke="#455a78" strokeWidth="8" strokeLinecap="round"/>
                  <g stroke="#243b63" strokeWidth="3">
                    <rect x="220" y="35" width="200" height="92" rx="12" fill="#263f75"/>
                    <rect x="238" y="20" width="38" height="20" rx="8" fill="#4d72b8"/><rect x="364" y="20" width="38" height="20" rx="8" fill="#4d72b8"/>
                    <circle cx="280" cy="72" r="8" fill="#f7d66b" stroke="none"/><circle cx="320" cy="72" r="8" fill="#f7d66b" stroke="none"/><circle cx="360" cy="72" r="8" fill="#f7d66b" stroke="none"/>
                    <text x="320" y="108" textAnchor="middle" fill="#fff" stroke="none" fontSize="18" fontWeight="900">AI AGENT</text>
                    <g transform="translate(55 225)"><rect width="200" height="100" rx="10" fill="#e2a52c"/><rect x="15" y="-13" width="35" height="18" rx="7" fill="#f2c65a"/><rect x="150" y="-13" width="35" height="18" rx="7" fill="#f2c65a"/><text x="100" y="58" textAnchor="middle" fill="#382b12" stroke="none" fontSize="18" fontWeight="900">PLANNER</text></g>
                    <g transform="translate(220 225)"><rect width="200" height="100" rx="10" fill="#268b73"/><rect x="15" y="-13" width="35" height="18" rx="7" fill="#54b69d"/><rect x="150" y="-13" width="35" height="18" rx="7" fill="#54b69d"/><text x="100" y="58" textAnchor="middle" fill="#fff" stroke="none" fontSize="18" fontWeight="900">TOOLS</text></g>
                    <g transform="translate(385 225)"><rect width="200" height="100" rx="10" fill="#8a56a8"/><rect x="15" y="-13" width="35" height="18" rx="7" fill="#b184c9"/><rect x="150" y="-13" width="35" height="18" rx="7" fill="#b184c9"/><text x="100" y="58" textAnchor="middle" fill="#fff" stroke="none" fontSize="18" fontWeight="900">VERIFY + MEMORY</text></g>
                  </g>
                  <text x="320" y="345" textAnchor="middle" fill="#34445f" fontSize="12" fontWeight="900" letterSpacing="1">AGENTIC WORKFLOW · PLAN · ACT · VERIFY</text>
                </svg>
              ) : project.illustration === 'ducks' ? (
                <svg className="lego-ducks-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <defs>
                    <linearGradient id="duck-sky" x2="0" y2="1"><stop offset="0" stopColor="#fff8dc"/><stop offset="1" stopColor="#dff1ed"/></linearGradient>
                    <filter id="duck-shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#425b52" floodOpacity=".18"/></filter>
                    <marker id="duck-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#527b83" strokeWidth="1.5"/></marker>
                  </defs>
                  <rect width="640" height="360" fill="url(#duck-sky)"/>
                  <path d="M0 286 Q150 258 300 286 T640 280 V360 H0Z" fill="#b9dfce"/>
                  <path d="M0 310 Q170 285 330 310 T640 302" fill="none" stroke="#8fc7b3" strokeWidth="3"/>
                  <g fill="none" stroke="#527b83" strokeWidth="4" strokeDasharray="7 7" markerEnd="url(#duck-arrow)">
                    <path d="M170 125 Q245 48 300 118"/>
                    <path d="M350 120 Q430 60 485 128"/>
                    <path d="M470 175 Q420 250 350 230"/>
                    <path d="M290 232 Q205 270 145 190"/>
                    <path d="M170 150 Q300 185 470 150" strokeDasharray="3 8" opacity=".65"/>
                  </g>
                  <g filter="url(#duck-shadow)">
                    <g transform="translate(82 94)">
                      <rect x="10" y="58" width="112" height="68" rx="22" fill="#f7c928" stroke="#c99513" strokeWidth="3"/>
                      <rect x="23" y="45" width="24" height="19" rx="8" fill="#ffdf58" stroke="#c99513" strokeWidth="2"/><rect x="83" y="45" width="24" height="19" rx="8" fill="#ffdf58" stroke="#c99513" strokeWidth="2"/>
                      <ellipse cx="70" cy="57" rx="43" ry="38" fill="#ffda3e" stroke="#c99513" strokeWidth="3"/>
                      <circle cx="56" cy="51" r="4" fill="#3c423b"/><circle cx="84" cy="51" r="4" fill="#3c423b"/>
                      <path d="M65 65 L95 70 L65 78 Q58 72 65 65Z" fill="#f28b28" stroke="#bd641d" strokeWidth="2"/>
                      <text x="70" y="150" textAnchor="middle" fill="#45635b" fontSize="12" fontWeight="900">SERVICE A</text>
                    </g>
                    <g transform="translate(255 55)">
                      <rect x="10" y="58" width="112" height="68" rx="22" fill="#f7c928" stroke="#c99513" strokeWidth="3"/>
                      <rect x="23" y="45" width="24" height="19" rx="8" fill="#ffdf58" stroke="#c99513" strokeWidth="2"/><rect x="83" y="45" width="24" height="19" rx="8" fill="#ffdf58" stroke="#c99513" strokeWidth="2"/>
                      <ellipse cx="70" cy="57" rx="43" ry="38" fill="#ffda3e" stroke="#c99513" strokeWidth="3"/>
                      <circle cx="56" cy="51" r="4" fill="#3c423b"/><circle cx="84" cy="51" r="4" fill="#3c423b"/>
                      <path d="M65 65 L95 70 L65 78 Q58 72 65 65Z" fill="#f28b28" stroke="#bd641d" strokeWidth="2"/>
                      <text x="70" y="150" textAnchor="middle" fill="#45635b" fontSize="12" fontWeight="900">SERVICE B</text>
                    </g>
                    <g transform="translate(435 100)">
                      <rect x="10" y="58" width="112" height="68" rx="22" fill="#f7c928" stroke="#c99513" strokeWidth="3"/>
                      <rect x="23" y="45" width="24" height="19" rx="8" fill="#ffdf58" stroke="#c99513" strokeWidth="2"/><rect x="83" y="45" width="24" height="19" rx="8" fill="#ffdf58" stroke="#c99513" strokeWidth="2"/>
                      <ellipse cx="70" cy="57" rx="43" ry="38" fill="#ffda3e" stroke="#c99513" strokeWidth="3"/>
                      <circle cx="56" cy="51" r="4" fill="#3c423b"/><circle cx="84" cy="51" r="4" fill="#3c423b"/>
                      <path d="M65 65 L95 70 L65 78 Q58 72 65 65Z" fill="#f28b28" stroke="#bd641d" strokeWidth="2"/>
                      <text x="70" y="150" textAnchor="middle" fill="#45635b" fontSize="12" fontWeight="900">DATABASE</text>
                    </g>
                    <g transform="translate(255 205) scale(.82)">
                      <rect x="10" y="58" width="112" height="68" rx="22" fill="#f7c928" stroke="#c99513" strokeWidth="3"/>
                      <rect x="23" y="45" width="24" height="19" rx="8" fill="#ffdf58" stroke="#c99513" strokeWidth="2"/><rect x="83" y="45" width="24" height="19" rx="8" fill="#ffdf58" stroke="#c99513" strokeWidth="2"/>
                      <ellipse cx="70" cy="57" rx="43" ry="38" fill="#ffda3e" stroke="#c99513" strokeWidth="3"/>
                      <circle cx="56" cy="51" r="4" fill="#3c423b"/><circle cx="84" cy="51" r="4" fill="#3c423b"/>
                      <path d="M65 65 L95 70 L65 78 Q58 72 65 65Z" fill="#f28b28" stroke="#bd641d" strokeWidth="2"/>
                      <text x="70" y="150" textAnchor="middle" fill="#45635b" fontSize="12" fontWeight="900">API GATEWAY</text>
                    </g>
                  </g>
                  <g fontSize="11" fontWeight="800" fill="#45635b">
                    <rect x="235" y="12" width="170" height="26" rx="13" fill="#fff" opacity=".9"/>
                    <text x="320" y="29" textAnchor="middle">C4 · CONNECTED COMPONENTS</text>
                    <text x="320" y="346" textAnchor="middle" fill="#527b83">REQUESTS · DATA · RELATIONSHIPS</text>
                  </g>
                </svg>
              ) : project.illustration === 'network' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <defs>
                    <pattern id="network-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#d5c9b9" /></pattern>
                    <linearGradient id="lego-bg" x2="0" y2="1"><stop offset="0" stopColor="#fff5df"/><stop offset="1" stopColor="#ead9bd"/></linearGradient>
                  </defs>
                  <rect width="640" height="360" fill="url(#lego-bg)"/>
                  <rect width="640" height="360" fill="url(#network-grid)"/>
                  <path d="M125 105 L285 175 L510 105 M125 265 L285 205 L510 265" fill="none" stroke="#8d9da2" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M125 105 L125 265 M510 105 L510 265" fill="none" stroke="#b7c4c5" strokeWidth="7" strokeDasharray="10 10"/>
                  <g stroke="#7b332b" strokeWidth="2">
                    <g transform="translate(65 67)">
                      <rect x="0" y="20" width="120" height="72" rx="8" fill="#d83b32"/><rect x="10" y="4" width="24" height="20" rx="8" fill="#ef6256"/><rect x="48" y="4" width="24" height="20" rx="8" fill="#ef6256"/><rect x="86" y="4" width="24" height="20" rx="8" fill="#ef6256"/><text x="60" y="64" textAnchor="middle" fill="#fff" stroke="none" fontSize="15" fontWeight="900">NODE A</text>
                    </g>
                    <g transform="translate(65 225)">
                      <rect x="0" y="20" width="120" height="72" rx="8" fill="#1769aa"/><rect x="10" y="4" width="24" height="20" rx="8" fill="#398ac5"/><rect x="48" y="4" width="24" height="20" rx="8" fill="#398ac5"/><rect x="86" y="4" width="24" height="20" rx="8" fill="#398ac5"/><text x="60" y="64" textAnchor="middle" fill="#fff" stroke="none" fontSize="15" fontWeight="900">NODE B</text>
                    </g>
                    <g transform="translate(455 67)">
                      <rect x="0" y="20" width="120" height="72" rx="8" fill="#2d944b"/><rect x="10" y="4" width="24" height="20" rx="8" fill="#51b66b"/><rect x="48" y="4" width="24" height="20" rx="8" fill="#51b66b"/><rect x="86" y="4" width="24" height="20" rx="8" fill="#51b66b"/><text x="60" y="64" textAnchor="middle" fill="#fff" stroke="none" fontSize="15" fontWeight="900">NODE C</text>
                    </g>
                    <g transform="translate(455 225)">
                      <rect x="0" y="20" width="120" height="72" rx="8" fill="#e3a323"/><rect x="10" y="4" width="24" height="20" rx="8" fill="#f3c14d"/><rect x="48" y="4" width="24" height="20" rx="8" fill="#f3c14d"/><rect x="86" y="4" width="24" height="20" rx="8" fill="#f3c14d"/><text x="60" y="64" textAnchor="middle" fill="#fff" stroke="none" fontSize="15" fontWeight="900">NODE D</text>
                    </g>
                  </g>
                  <g transform="translate(240 126)" stroke="#173d61" strokeWidth="3">
                    <rect x="0" y="22" width="160" height="112" rx="12" fill="#174f7d"/>
                    <rect x="12" y="2" width="30" height="25" rx="10" fill="#347fb0"/><rect x="65" y="2" width="30" height="25" rx="10" fill="#347fb0"/><rect x="118" y="2" width="30" height="25" rx="10" fill="#347fb0"/>
                    <g fill="#f5d36e" stroke="none"><circle cx="30" cy="63" r="7"/><circle cx="55" cy="63" r="7"/><circle cx="80" cy="63" r="7"/><circle cx="105" cy="63" r="7"/><circle cx="130" cy="63" r="7"/></g>
                    <text x="80" y="100" textAnchor="middle" fill="#fff" stroke="none" fontSize="17" fontWeight="900" letterSpacing="1">SWITCH</text>
                  </g>
                  <g stroke="#fff" strokeWidth="2">
                    <rect x="198" y="145" width="28" height="18" rx="4" fill="#efb52f"/><rect x="410" y="145" width="28" height="18" rx="4" fill="#efb52f"/><rect x="306" y="75" width="28" height="18" rx="4" fill="#efb52f"/>
                    <circle cx="211" cy="143" r="5" fill="#ffe18b"/><circle cx="423" cy="143" r="5" fill="#ffe18b"/><circle cx="319" cy="73" r="5" fill="#ffe18b"/>
                  </g>
                  <rect x="145" y="15" width="350" height="28" rx="14" fill="#fff" opacity=".9"/>
                  <text x="320" y="34" textAnchor="middle" fill="#304653" fontSize="12" fontWeight="900" letterSpacing="1">PACKET ROUTING · NETWORK SCHEDULE</text>
                </svg>
              ) : project.illustration === 'optics' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#edf4f7"/>
                  <path d="M55 180 L210 180" stroke="#e6a52e" strokeWidth="9" strokeLinecap="round"/>
                  <path d="M430 180 L585 180" stroke="#e6a52e" strokeWidth="9" strokeLinecap="round"/>
                  <path d="M210 180 L125 95" stroke="#d58a26" strokeWidth="5" fill="none"/>
                  <g stroke="#34495e" strokeWidth="2">
                    <rect x="210" y="95" width="38" height="170" rx="4" fill="#8ecae6"/>
                    <rect x="248" y="95" width="38" height="170" rx="4" fill="#b7d7a8"/>
                    <rect x="286" y="95" width="38" height="170" rx="4" fill="#e9c46a"/>
                    <rect x="324" y="95" width="38" height="170" rx="4" fill="#b7d7a8"/>
                    <rect x="362" y="95" width="38" height="170" rx="4" fill="#8ecae6"/>
                  </g>
                  <path d="M210 180 L400 180" stroke="#e6a52e" strokeWidth="6" fill="none"/>
                  <path d="M210 180 L125 95" stroke="#d58a26" strokeWidth="5" fill="none"/>
                  <path d="M400 180 L485 115" stroke="#2a9d8f" strokeWidth="5" fill="none"/>
                  <g fill="#34495e" fontSize="13" fontWeight="800">
                    <text x="320" y="55" textAnchor="middle">MULTILAYER THIN FILM</text>
                    <text x="105" y="78" textAnchor="middle">REFLECTION</text>
                    <text x="520" y="100" textAnchor="middle">TRANSMISSION</text>
                    <text x="320" y="300" textAnchor="middle">R(λ) · T(λ) · A(λ)</text>
                  </g>
                </svg>
              ) : project.illustration === 'api-exchange' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#e8f1f8"/>
                  <path d="M225 165 L415 165" stroke="#455a64" strokeWidth="10" strokeDasharray="10 8"/>
                  <path d="M415 215 L225 215" stroke="#2e7d32" strokeWidth="10" strokeDasharray="10 8"/>
                  <g transform="translate(65 110)" stroke="#1b3a57" strokeWidth="2">
                    <rect x="0" y="22" width="160" height="115" rx="10" fill="#1976d2"/>
                    <rect x="14" y="4" width="32" height="22" rx="8" fill="#42a5f5"/><rect x="114" y="4" width="32" height="22" rx="8" fill="#42a5f5"/>
                    <text x="80" y="75" textAnchor="middle" fill="#fff" stroke="none" fontSize="15" fontWeight="900">CLIENT / API</text>
                    <text x="80" y="102" textAnchor="middle" fill="#bbdefb" stroke="none" fontSize="12" fontWeight="800">OPENAPI 3.1</text>
                  </g>
                  <g transform="translate(415 110)" stroke="#4a2c0a" strokeWidth="2">
                    <rect x="0" y="22" width="160" height="115" rx="10" fill="#ef6c00"/>
                    <rect x="14" y="4" width="32" height="22" rx="8" fill="#ffa726"/><rect x="114" y="4" width="32" height="22" rx="8" fill="#ffa726"/>
                    <text x="80" y="75" textAnchor="middle" fill="#fff" stroke="none" fontSize="15" fontWeight="900">SERVICE / DB</text>
                    <text x="80" y="102" textAnchor="middle" fill="#ffe0b2" stroke="none" fontSize="12" fontWeight="800">JSON · XML</text>
                  </g>
                  <text x="320" y="34" textAnchor="middle" fill="#263238" fontSize="12" fontWeight="900">REST &amp; SOAP API CONTRACTS</text>
                </svg>
              ) : project.illustration === 'data-organizer' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#f7efe0"/>
                  <rect x="85" y="65" width="470" height="245" rx="14" fill="#5d4037" stroke="#3e2723" strokeWidth="3"/>
                  <rect x="105" y="85" width="135" height="95" rx="8" fill="#d32f2f"/><text x="172" y="135" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">DIMENSIONS</text>
                  <rect x="252" y="85" width="135" height="95" rx="8" fill="#1976d2"/><text x="320" y="135" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">FACTS</text>
                  <rect x="400" y="85" width="135" height="95" rx="8" fill="#388e3c"/><text x="467" y="135" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">DMRS</text>
                  <rect x="105" y="195" width="208" height="95" rx="8" fill="#f9a825"/><text x="209" y="245" textAnchor="middle" fill="#3e2723" fontSize="14" fontWeight="900">DATA DICTIONARY</text>
                  <rect x="327" y="195" width="208" height="95" rx="8" fill="#7b1fa2"/><text x="431" y="245" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">OLAP CUBE_1111</text>
                  <text x="320" y="34" textAnchor="middle" fill="#3e2723" fontSize="12" fontWeight="900">ORACLE GLOBAL11 · DATA CATALOG</text>
                </svg>
              ) : project.illustration === 'territory-city' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#e2f1e9"/>
                  <rect x="0" y="278" width="640" height="82" fill="#78909c"/>
                  <rect x="90" y="54" width="460" height="205" rx="18" fill="#2d6a4f" stroke="#1b4332" strokeWidth="4"/>
                  <text x="320" y="91" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="900">
                    {language === 'ru' ? 'ЕДИНЫЙ ПРОГРАММНЫЙ КОМПЛЕКС' : 'UNIFIED SOFTWARE SYSTEM'}
                  </text>
                  <path d="M320 108 V132 M180 132 H460 M180 132 V151 M320 132 V151 M460 132 V151" fill="none" stroke="#d8f3dc" strokeWidth="5" strokeLinecap="round"/>
                  <g stroke="#1b4332" strokeWidth="2">
                    <rect x="112" y="151" width="136" height="78" rx="9" fill="#40916c"/>
                    <rect x="252" y="151" width="136" height="78" rx="9" fill="#287c69"/>
                    <rect x="392" y="151" width="136" height="78" rx="9" fill="#1d6b55"/>
                  </g>
                  <g fill="#fff" textAnchor="middle" fontSize="13" fontWeight="900">
                    <text x="180" y="184">{language === 'ru' ? 'СТАЦИОНАРНЫЙ' : 'STATIONARY'}</text>
                    <text x="180" y="204">{language === 'ru' ? 'КОНТУР' : 'CONTOUR'}</text>
                    <text x="320" y="184">{language === 'ru' ? 'МОБИЛЬНЫЙ' : 'MOBILE'}</text>
                    <text x="320" y="204">{language === 'ru' ? 'КОНТУР' : 'CONTOUR'}</text>
                    <text x="460" y="184">{language === 'ru' ? 'ШЛЮЗОВОЙ' : 'GATEWAY'}</text>
                    <text x="460" y="204">{language === 'ru' ? 'КОНТУР' : 'CONTOUR'}</text>
                  </g>
                  <path d="M180 229 V247 H460 V229 M320 247 V278" fill="none" stroke="#f4d35e" strokeWidth="5" strokeLinecap="round"/>
                  <text x="320" y="305" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="900">
                    {language === 'ru' ? 'ОБМЕН ДАННЫМИ МЕЖДУ КОМПОНЕНТАМИ' : 'INTER-COMPONENT DATA EXCHANGE'}
                  </text>
                </svg>
              ) : project.illustration === 'architecture-models' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#eceef2"/>
                  <rect x="40" y="275" width="560" height="16" rx="8" fill="#b0bec5"/>
                  <rect x="65" y="153" width="115" height="122" rx="8" fill="#e53935"/><text x="122" y="218" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">RUDP</text>
                  <rect x="198" y="123" width="115" height="152" rx="8" fill="#1e88e5"/><text x="255" y="205" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="900">INFOTAINMENT</text>
                  <rect x="331" y="143" width="115" height="132" rx="8" fill="#43a047"/><text x="388" y="212" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">WOLFSSL</text>
                  <rect x="464" y="113" width="115" height="162" rx="8" fill="#fb8c00"/><text x="521" y="198" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">VALHALLA</text>
                  <text x="320" y="34" textAnchor="middle" fill="#263238" fontSize="12" fontWeight="900">C4 ARCHITECTURE CASE STUDIES</text>
                </svg>
              ) : (
                <img src={project.image} alt={project.alt} loading="lazy" />
              )}
              <span>{project.number}</span>
            </div>
            <div className="lego-project-content">
              <h4>{project.url ? <a href={project.url} target="_blank" rel="noopener noreferrer">{project.title} ↗</a> : project.title}</h4>
              <h5>{project.subtitle}</h5>
              <p className="lego-project-intro">{project.intro}</p>
              {project.number === '01' && (
                <button
                  type="button"
                  className="lego-project-link"
                  onClick={() => setShowOrdersDemo((open) => !open)}
                  aria-expanded={showOrdersDemo}
                >
                  {showOrdersDemo
                    ? (language === 'ru' ? 'Скрыть интерактивную панель' : 'Hide interactive panel')
                    : (language === 'ru' ? 'Открыть интерактивную панель' : 'Open interactive panel')} ↗
                </button>
              )}
              {project.number === '09' && (
                <button type="button" className="lego-project-link" onClick={() => setShowFilmDemo((open) => !open)} aria-expanded={showFilmDemo}>
                  {showFilmDemo ? (language === 'ru' ? 'Скрыть браузерное демо' : 'Hide browser demo') : (language === 'ru' ? 'Показать пример расчёта' : 'View calculation example')} ↗
                </button>
              )}
              {project.number === '10' && (
                <button type="button" className="lego-project-link" onClick={() => setShowClaimSchema((open) => !open)} aria-expanded={showClaimSchema}>
                  {showClaimSchema ? (language === 'ru' ? 'Скрыть схему данных' : 'Hide data schema') : (language === 'ru' ? 'Открыть динамическую схему' : 'Open interactive schema')} ↗
                </button>
              )}
              {project.url ? (
                <a className="lego-project-link" href={project.url} target="_blank" rel="noopener noreferrer">{project.urlLabel || (language === 'ru' ? 'Открыть проект' : 'Open project')} ↗</a>
              ) : project.status ? (
                <span className="lego-project-link lego-project-status">{project.status}</span>
              ) : null}

              {project.repoUrl && (
                <a className="lego-project-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  {language === 'ru' ? 'Репозиторий GitHub' : 'GitHub repository'} ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {showOrdersDemo && <OrdersApiDemo language={language} onClose={() => setShowOrdersDemo(false)} />}
      {showFilmDemo && <FilmOpticsBrowserDemo language={language} onClose={() => setShowFilmDemo(false)} />}
      {showClaimSchema && <ClaimSchemaBrowserDemo language={language} onClose={() => setShowClaimSchema(false)} />}

      <div className="lego-closing">
        <h3>{copy.closingTitle}</h3>
        <p>{copy.closing}</p>
      </div>
    </section>
  );
}
