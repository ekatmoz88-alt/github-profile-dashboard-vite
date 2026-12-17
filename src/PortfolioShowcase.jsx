import { useState } from 'react';
import './PortfolioShowcase.css';

const PROJECTS = {
  ru: [
    {
      number: '01',
      title: 'API Documentation & Integration Analysis',
      url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
      repoUrl: 'https://github.com/ekatmoz88-alt/api-docs-portfolio-v2',
      subtitle: 'API-контракты и интеграционные сценарии',
      illustration: 'api-exchange',
      alt: 'Два набора LEGO, соединённые для обмена деталями',
      intro: 'Проект показывает, как описывать взаимодействие программ через API: структуру запросов и ответов, правила обмена данными и сценарии интеграции.',
      tasks: ['Структурирую описание API и интеграционных сценариев.', 'Разбираю параметры, схемы запросов и ответов.', 'Сверяю документацию с примерами и контрактами.', 'Отмечаю неоднозначности и пробелы в описании.'],
      plain: 'Документирую правила, по которым программы обмениваются данными.',
    },
    {
      number: '02',
      title: 'Oracle Global11',
      url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/',
      repoUrl: 'https://github.com/ekatmoz88-alt/global11-demo-data-platform',
      subtitle: 'Структура данных и каталог Oracle',
      illustration: 'data-organizer',
      alt: 'Отсортированные детали LEGO в органайзере',
      intro: 'Кейс посвящён исследованию структуры данных: таблиц, связей, словаря данных и организации аналитических наборов.',
      tasks: ['Исследую структуру схемы Oracle.', 'Описываю назначение таблиц и связи между ними.', 'Формирую словарь данных и карту сущностей.', 'Рассматриваю структуру данных для аналитической обработки OLAP.'],
      plain: 'Систематизирую сведения о таблицах, полях и связях базы данных.',
    },
    {
      number: '03',
      title: 'ППО «Территория» и АРМ «Дешифратор»',
      url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      subtitle: 'Исследование компонентов, данных и интерфейсов',
      illustration: 'territory-city',
      alt: 'Город из LEGO с соединёнными зданиями и дорогами',
      intro: 'Исследование программного комплекса и отдельного рабочего места: границы подсистем, структуры Oracle, SOAP-интерфейсы, локальное хранилище SQLite и сценарии работы с электронными досье.',
      tasks: ['Исследую состав компонентов и границы подсистем.', 'Сопоставляю структуры Oracle и назначение таблиц CORE_*.', 'Анализирую SOAP-интерфейсы и потоки обмена.', 'Отдельно исследую локальную БД SQLite и работу АРМ с электронными досье.', 'Разделяю подтверждённое кодом, сведения из документации и открытые вопросы.'],
      plain: 'Восстанавливаю устройство системы по коду, данным и интерфейсам, не подменяя пробелы догадками.',
    },
    {
      number: '04',
      title: 'Architecture Case Studies',
      url: './architecture-case-studies.html',
      subtitle: 'Архитектурные кейсы на основе репозиториев',
      illustration: 'architecture-models',
      alt: 'Несколько архитектурных моделей LEGO',
      intro: 'Подборка кейсов по устройству программных систем: компоненты, интерфейсы, взаимодействия и архитектурные представления. Каждый кейс связан с исходным репозиторием и доступными артефактами.',
      tasks: ['Изучаю структуру выбранных программных систем.', 'Выделяю компоненты и границы ответственности.', 'Показываю связи и последовательности взаимодействия.', 'Сверяю архитектурные описания с материалами репозитория.'],
      plain: 'Показываю устройство системы через компоненты, связи и сценарии взаимодействия.',
    },
    {
      number: '05',
      title: 'Network Schedule Documentation',
      url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/',
      repoUrl: 'https://github.com/ekatmoz88-alt/network-schedule-docs',
      subtitle: 'Сетевые протоколы, маршрутизация и расписания',
      illustration: 'network',
      alt: 'LEGO-сеть: узлы соединены каналами с центральным коммутатором, по каналам передаются пакеты',
      intro: 'Документационный кейс по сетевым взаимодействиям: топологии SpaceWire и Ethernet, передача пакетов, wormhole routing, условия deadlock и распределение временных слотов.',
      tasks: ['Описываю топологии SpaceWire и Ethernet.', 'Разбираю формат и движение пакетов, включая wormhole routing.', 'Фиксирую условия возникновения deadlock.', 'Анализирую расписание временных слотов и возможные конфликты.'],
      plain: 'Объясняю сетевой обмен и ограничения, которые влияют на доставку пакетов.',
    },
    {
      number: '06',
      title: 'QuietGridLabs C4 Editor',
      url: 'https://ekatmoz88-alt.github.io/quietgridlabs-c4-editor/',
      repoUrl: 'https://github.com/ekatmoz88-alt/quietgridlabs-c4-editor',
      subtitle: 'Редактор архитектурных представлений C4',
      illustration: 'ducks',
      alt: 'Жёлтые LEGO-утята соединены линиями и стрелками, показывающими связи между элементами архитектуры',
      intro: 'Инструмент для визуального представления программной архитектуры. Позволяет размещать элементы системы, показывать связи между ними и рассматривать структуру на уровнях C4.',
      tasks: ['Представляю компоненты системы отдельными элементами.', 'Задаю связи и направления взаимодействия.', 'Использую уровни C4 для разных архитектурных представлений.', 'Делаю структуру и зависимости наглядными.'],
      plain: 'Собираю архитектурную картину из компонентов и связей.',
    },
    {
      number: '07',
      title: 'UMMS SOAP Reference',
      url: 'https://umms-soap-reference.vercel.app/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      subtitle: 'Исследование legacy SOAP-контракта',
      illustration: 'api-exchange',
      alt: 'Схема обмена данными между SOAP-клиентом и сервисом',
      intro: 'Исследую исторический .NET SOAP proxy UMMS и оформляю структуру доступных операций в справочник. Выводы ограничены тем, что удалось подтвердить по generated proxy и локальным проверкам.',
      tasks: ['Разобрала девять операций по generated proxy.', 'Подтвердила операцию getCountryDictionary и связанный тип dictionary.', 'Отделила поля-маркеры от самостоятельных справочников.', 'Проверила сборку .NET 8 клиента и создание клиента с локальным тестовым endpoint.', 'Не заявляю успешный вызов реального сервиса: он не подтверждён.'],
      plain: 'Документирую найденные SOAP-операции и явно отмечаю, что пока не подтверждено.',
    },
    {
      number: '08',
      title: 'Agentic AI Workbench',
      repoUrl: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench',
      subtitle: 'Прототип многоэтапного AI-agent workflow',
      illustration: 'agent-workbench',
      alt: 'LEGO-блоки Analyst, Architect, Developer, Technical Writer и QA соединены в команду AI-агентов',
      intro: 'Прототип рабочего процесса с пятью ролями: Analyst, Architect, Developer, Technical Writer и QA. Результаты этапов передаются дальше в виде типизированных артефактов.',
      tasks: ['Реализованы пять ролей: Analyst, Architect, Developer, Technical Writer и QA.', 'Поддерживаются детерминированный demo-режим, локальная Ollama и удалённый LLM API.', 'Между этапами передаются типизированные артефакты.', 'AI Evaluation Lab помогает оценивать ответы на тестовых задачах.', 'Автоматическая оценка не заменяет проверку человеком.'],
      plain: 'Прототип показывает, как организовать работу нескольких ИИ-агентов и проверять их результаты по этапам.',
      status: 'Прототип реализован · в разработке',
    },
    {
      number: '09',
      title: 'AI Claim Verification',
      repoUrl: 'https://github.com/ekatmoz88-alt/ai-claim-verification',
      subtitle: 'Проверка технических утверждений ИИ по источникам',
      illustration: 'claim-verification',
      alt: 'LEGO-модель: утверждение ИИ сопоставляется с кодом, конфигурацией и тестами',
      intro: 'Инструмент принимает структурированные утверждения ИИ и проверяет, есть ли для них подтверждения в материалах проекта: исходном коде, конфигурации, OpenAPI, тестах и CI.',
      tasks: ['Проверяю утверждения по конкретной версии проекта.', 'Сверяю Git-якоря, commit и blob SHA, а также диапазоны строк.', 'Разделяю подтверждённое, опровергнутое и неустановленное.', 'Фиксирую evidence, policy flags и ограничения проверки.', 'Не считаю отсутствие доказательства доказательством ошибки.'],
      plain: 'Помогаю проверить, не выдумал ли ИИ факт о программном проекте.',
      status: 'CLI-инструмент · без вызова LLM',
    },
    {
      number: '10',
      title: 'UMMS Local SOAP Stand',
      repoUrl: 'https://github.com/ekatmoz88-alt/umms-local-stand',
      ciUrl: 'https://github.com/ekatmoz88-alt/umms-local-stand/actions/runs/49795737841',
      subtitle: 'Исследование legacy SOAP и локальный mock-сервер',
      illustration: 'api-exchange',
      alt: 'LEGO-модель обмена SOAP-сообщениями между клиентом и локальным mock-сервером',
      intro: 'Исследование legacy SOAP-интеграции: декомпиляция C#-клиента, анализ Java-байткода, восстановление контракта и локальный SOAP 1.1 mock. Рабочий сервис не вызывается.',
      tasks: ['Восстановила девять операций по C# SOAP proxy.', 'Реализовала mock только для searchPersonFile, processS3 и rollbackS3.', 'Проверяю структуру SOAP-сообщений и порядок полей.', 'Покрыла локальный стенд четырьмя тестами.', 'Использую синтетические данные; mock не предназначен для рабочей сети.'],
      plain: 'Проверяю устройство старого SOAP-интерфейса на локальном тестовом стенде.',
      status: 'Локальный mock · CI passed (run #74)',
    },
    {
      number: '11',
      title: 'Film Optics Analyzer',
      url: 'https://github.com/ekatmoz88-alt/film-optics-analyzer/releases/tag/v1.0.0',
      repoUrl: 'https://github.com/ekatmoz88-alt/film-optics-analyzer',
      urlLabel: 'Скачать программу (v1.0.0)',
      subtitle: 'Python-инструмент для расчёта тонкоплёночной оптики',
      illustration: 'optics',
      alt: 'Свет проходит через несколько тонких оптических слоёв',
      intro: 'Open-source Python-приложение под лицензией MIT для расчёта оптических характеристик многослойных тонкоплёночных структур. Включает CLI, обработку файлов FilmMgr и настольный GUI.',
      tasks: ['Читаю и разбираю файлы FilmMgr формата .dan.', 'Рассчитываю спектральные коэффициенты отражения R, пропускания T и поглощения A.', 'Сверяю результаты с контрольными примерами.', 'Поддерживаю CLI и графическое приложение.', 'Публикую Python-дистрибутивы и сборки GUI для Linux и Windows.'],
      plain: 'Программа рассчитывает отражение, пропускание и поглощение света в многослойной структуре.',
    }
  ],
  en: [
    {
      number: '01',
      title: 'API Documentation & Integration Analysis',
      url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
      repoUrl: 'https://github.com/ekatmoz88-alt/api-docs-portfolio-v2',
      subtitle: 'API contracts and integration scenarios',
      illustration: 'api-exchange',
      alt: 'Two LEGO sets connected to exchange parts',
      intro: 'This project demonstrates how to document application interfaces: request and response structures, data-exchange rules, and integration scenarios.',
      tasks: ['Structure API and integration documentation.', 'Review request and response schemas and parameters.', 'Compare documentation with examples and available contracts.', 'Identify ambiguities and missing details.'],
      plain: 'I document the rules that allow applications to exchange data.',
    },
    {
      number: '02',
      title: 'Oracle Global11',
      url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/',
      repoUrl: 'https://github.com/ekatmoz88-alt/global11-demo-data-platform',
      subtitle: 'Oracle data structures and catalogue',
      illustration: 'data-organizer',
      alt: 'LEGO bricks sorted in an organizer',
      intro: 'A data-analysis case covering database structures, tables, relationships, data dictionaries, and analytical data organization.',
      tasks: ['Explore the Oracle schema structure.', 'Describe table purposes and relationships.', 'Build a data dictionary and entity map.', 'Review data structures used for OLAP analytics.'],
      plain: 'I organize information about database tables, fields, and relationships.',
    },
    {
      number: '03',
      title: 'PPO Territory & ARM Deshifrator',
      url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      subtitle: 'Как устроена большая система',
      illustration: 'territory-city',
      alt: 'Connected LEGO city with buildings and roads',
      intro: 'An investigation of an enterprise software suite and a separate workstation: subsystem boundaries, Oracle structures, SOAP interfaces, local SQLite storage, and electronic dossier workflows.',
      tasks: ['Map components and subsystem boundaries.', 'Compare Oracle structures and CORE_* table roles.', 'Analyze SOAP interfaces and data-exchange paths.', 'Investigate the workstation local SQLite database and dossier workflows.', 'Separate code-confirmed facts, documentation-only statements, and open questions.'],
      plain: 'I reconstruct system behavior from code, data, and interfaces without filling evidence gaps with assumptions.',
    },
    {
      number: '04',
      title: 'Architecture Case Studies',
      url: './architecture-case-studies.html',
      subtitle: 'Repository-based architecture case studies',
      illustration: 'architecture-models',
      alt: 'Several LEGO architecture models',
      intro: 'A collection of software architecture case studies covering components, interfaces, interactions, and architecture views. Each case links to its source repository and available artifacts.',
      tasks: ['Study the structure of selected software systems.', 'Identify components and responsibility boundaries.', 'Describe relationships and interaction sequences.', 'Compare architecture descriptions with repository evidence.'],
      plain: 'I explain systems through their components, relationships, and interaction scenarios.',
    },
    {
      number: '05',
      title: 'Network Schedule & Technical Documentation',
      url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/',
      repoUrl: 'https://github.com/ekatmoz88-alt/network-schedule-docs',
      subtitle: 'Network protocols, routing, and scheduling',
      illustration: 'network',
      alt: 'LEGO network: nodes connected through channels to a central switch, with packets in transit',
      intro: 'A technical documentation case covering SpaceWire and Ethernet topologies, packet transfer, wormhole routing, deadlock conditions, and time-slot allocation.',
      tasks: ['Document SpaceWire and Ethernet topologies.', 'Describe packet structure and routing, including wormhole routing.', 'Record conditions that can lead to deadlock.', 'Analyze time-slot schedules and possible conflicts.'],
      plain: 'I explain network data exchange and constraints that affect packet delivery.',
    },
    {
      number: '06',
      title: 'QuietGridLabs C4 Editor',
      url: 'https://ekatmoz88-alt.github.io/quietgridlabs-c4-editor/',
      repoUrl: 'https://github.com/ekatmoz88-alt/quietgridlabs-c4-editor',
      subtitle: 'C4 architecture diagram editor',
      illustration: 'ducks',
      alt: 'Yellow LEGO ducklings connected by lines and arrows that show architecture relationships',
      intro: 'A tool for visualizing software architecture. It lets users place system elements, show their relationships, and represent the system at C4 levels.',
      tasks: ['Represent system components as separate elements.', 'Define relationships and interaction directions.', 'Use C4 levels for different architecture views.', 'Make system structure and dependencies visible.'],
      plain: 'I build an architecture view from system components and relationships.',
    },
    {
      number: '07',
      title: 'UMMS SOAP Reference',
      url: 'https://umms-soap-reference.vercel.app/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      subtitle: 'Legacy SOAP contract investigation',
      illustration: 'api-exchange',
      alt: 'Diagram of data exchange between a SOAP client and service',
      intro: 'I investigate the historical UMMS .NET SOAP proxy and document the available operations in a focused reference. Conclusions are limited to what was confirmed from the generated proxy and local checks.',
      tasks: ['Reviewed nine operations in the generated proxy.', 'Confirmed the getCountryDictionary operation and its dictionary type.', 'Distinguished marker fields from standalone dictionaries.', 'Checked .NET 8 client compilation and creation with a local test endpoint.', 'A live call to the actual service is not claimed as verified.'],
      plain: 'I document the SOAP operations found and clearly mark what remains unverified.',
    },
    {
      number: '08',
      title: 'Agentic AI Workbench',
      repoUrl: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench',
      subtitle: 'Multi-stage AI-agent workflow prototype',
      illustration: 'agent-workbench',
      alt: 'LEGO blocks representing Analyst, Architect, Developer, Technical Writer and QA agents',
      intro: 'A workflow prototype with five roles: Analyst, Architect, Developer, Technical Writer, and QA. Outputs are passed between stages as typed artifacts.',
      tasks: ['Implements five roles: Analyst, Architect, Developer, Technical Writer, and QA.', 'Supports deterministic demo, local Ollama, and remote LLM API modes.', 'Passes typed artifacts between workflow stages.', 'Includes an AI Evaluation Lab for test-task evaluation.', 'Automated scoring does not replace human review.'],
      plain: 'A prototype showing how multiple AI agents can work in stages and have their outputs evaluated.',
      status: 'Prototype implemented · in development',
    },
    {
      number: '09',
      title: 'AI Claim Verification',
      repoUrl: 'https://github.com/ekatmoz88-alt/ai-claim-verification',
      subtitle: 'Verification of AI-generated technical claims against evidence',
      illustration: 'claim-verification',
      alt: 'LEGO model matching an AI claim against source code, configuration, and tests',
      intro: 'A tool that accepts structured AI-generated claims and checks them against project evidence: source code, configuration, OpenAPI contracts, tests, and CI results.',
      tasks: ['Verify claims against a specific project version.', 'Check Git anchors, commit and blob SHAs, and line ranges.', 'Distinguish supported, refuted, and unconfirmed claims.', 'Record evidence, policy flags, and verification limits.', 'Do not treat missing evidence as proof that a claim is false.'],
      plain: 'Helps check whether an AI has invented a fact about a software project.',
      status: 'CLI tool · does not call an LLM',
    },
    {
      number: '10',
      title: 'UMMS Local SOAP Stand',
      repoUrl: 'https://github.com/ekatmoz88-alt/umms-local-stand',
      ciUrl: 'https://github.com/ekatmoz88-alt/umms-local-stand/actions/runs/49795737841',
      subtitle: 'Legacy SOAP investigation and local mock server',
      illustration: 'api-exchange',
      alt: 'LEGO model of SOAP message exchange between a client and a local mock server',
      intro: 'An investigation of a legacy SOAP integration: decompiling the C# client, inspecting Java bytecode, reconstructing the contract, and building a local SOAP 1.1 mock. The production service is not called.',
      tasks: ['Reconstructed nine operations from the C# SOAP proxy.', 'Implemented a mock for searchPersonFile, processS3, and rollbackS3 only.', 'Check SOAP message structure and field ordering.', 'Covered the local stand with four tests.', 'Use synthetic data; the mock is not intended for production networks.'],
      plain: 'Investigates a legacy SOAP interface using a local test stand.',
      status: 'Local mock · CI passed (run #74)',
    },
    {
      number: '11',
      title: 'Film Optics Analyzer',
      url: 'https://github.com/ekatmoz88-alt/film-optics-analyzer/releases/tag/v1.0.0',
      repoUrl: 'https://github.com/ekatmoz88-alt/film-optics-analyzer',
      urlLabel: 'Download app (v1.0.0)',
      subtitle: 'Python tool for thin-film optical calculations',
      illustration: 'optics',
      alt: 'Light passing through several thin optical layers',
      intro: 'An open-source Python application under the MIT license for calculating optical properties of multilayer thin-film structures. It includes a CLI, FilmMgr file handling, and a desktop GUI.',
      tasks: ['Parse FilmMgr .dan project files.', 'Calculate spectral reflectance R, transmittance T, and absorption A.', 'Compare results with reference cases.', 'Provide a CLI and desktop GUI.', 'Publish Python distributions and GUI builds for Linux and Windows.'],
      plain: 'The application calculates reflection, transmission, and absorption in multilayer structures.',
    }
  ],
};

const COPY = {
  ru: {
    eyebrow: 'СИСТЕМНЫЙ АНАЛИЗ · ТЕХНИЧЕСКАЯ ДОКУМЕНТАЦИЯ · ПРОВЕРКА ИИ',
    title: 'Анализирую системы. Проверяю технические выводы ИИ.',
    intro: 'Специализируюсь на анализе программных систем, технической документации и проверке результатов работы ИИ. Работаю с исходным кодом, API-контрактами (OpenAPI) и тестами: превращаю размытые требования в структурированные спецификации, а ИИ-выводы — в документированные findings с подтверждениями и оценкой рисков.',
    section: '11 проектов — системный анализ, API и проверка ИИ',

    note: 'Проекты показывают разные стороны работы с программными системами: анализ кода и данных, API-контракты, архитектуру, техническую документацию и проверку ИИ. Не каждый проект является аудитом ИИ.',
    tasks: 'Что я делаю в проекте',
    plain: 'Простыми словами',
    closingTitle: 'Как я проверяю технические выводы',
    closing: 'Требование → спецификация → анализ системы и исходного кода → сверка API-контрактов и тестов → проверка вывода ИИ по источникам → findings и оценка рисков. Если доказательств недостаточно, это фиксируется как ограничение, а не заменяется догадкой.',
  },
  en: {
    eyebrow: 'SYSTEMS ANALYSIS · TECHNICAL DOCUMENTATION · AI OUTPUT REVIEW',
    title: 'I analyze systems and verify AI-generated findings.',
    intro: 'I specialize in software systems analysis, technical documentation, and verification of AI-generated outputs. I work with source code, OpenAPI contracts, and tests: turning ambiguous requirements into structured specifications and AI outputs into documented findings with evidence and risk assessment.',
    section: '11 projects — systems analysis, APIs, and AI verification',

    note: 'These projects demonstrate different aspects of software systems work: code and data analysis, API contracts, architecture, technical documentation, and AI-output review. Not every project is an AI audit.',
    tasks: 'What I do in each project',
    plain: 'In simple terms',
    closingTitle: 'How I verify technical findings',
    closing: 'Requirement → specification → system and source-code analysis → API contract and test review → AI-output verification against sources → findings and risk assessment. Missing evidence is reported as a limitation, not replaced with assumptions.'
  },
};

export default function PortfolioShowcase() {
  const [language, setLanguage] = useState('ru');
  const copy = COPY[language];

  return (
    <section className="lego-portfolio" aria-labelledby="lego-portfolio-title">
      <div className="lego-portfolio-heading">
        <div>
          <p className="lego-eyebrow">{copy.eyebrow}</p>
          <h2 id="lego-portfolio-title">{copy.title}</h2>
          <p className="lego-intro">{copy.intro}</p>
        </div>
        <div className="lego-language-switch" role="group" aria-label="Portfolio language">
          <button type="button" className={language === 'ru' ? 'active' : ''} aria-pressed={language === 'ru'} onClick={() => setLanguage('ru')}>Русский</button>
          <button type="button" className={language === 'en' ? 'active' : ''} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>English</button>
        </div>
      </div>

      <div className="lego-section-title">
        <h3>{copy.section}</h3>
        <p>{copy.note}</p>
      </div>

      <section className="validation-method" aria-labelledby="validation-method-title">
        <h3 id="validation-method-title">{language === 'ru' ? 'Моя методика проверки' : 'My validation method'}</h3>
        <p>{language === 'ru' ? 'Проверка проходит по четырём слоям. Если данных недостаточно, это отмечается отдельно — пробелы не заполняются догадками.' : 'The review follows four layers. If evidence is missing, the gap is reported rather than filled with assumptions.'}</p>
        <ol>
          {(language === 'ru' ? [
            ['01 · Структура системы', 'Компоненты, границы ответственности, интерфейсы и потоки данных.'],
            ['02 · Код, API и тесты', 'Сверка реализации с OpenAPI/SOAP-контрактами, примерами и результатами тестов.'],
            ['03 · Проверка выводов ИИ', 'Поиск подтверждений в коде и документации, выявление противоречий и неподтверждённых утверждений.'],
            ['04 · Findings и риски', 'Фиксация доказательств, ограничений проверки, влияния и уровня риска.']
          ] : [
            ['01 · System structure', 'Components, responsibility boundaries, interfaces, and data flows.'],
            ['02 · Code, APIs, and tests', 'Compare implementation with OpenAPI/SOAP contracts, examples, and test results.'],
            ['03 · AI-output verification', 'Find evidence in code and documentation; identify contradictions and unsupported claims.'],
            ['04 · Findings and risks', 'Record evidence, validation limits, impact, and risk level.']
          ]).map(([title, description]) => <li key={title}><strong>{title}</strong><span>{description}</span></li>)}
        </ol>
      </section>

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
              ) : project.illustration === 'claim-verification' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#f3eee4"/>
                  <path d="M145 174 H495" stroke="#64748b" strokeWidth="12" strokeLinecap="round" strokeDasharray="12 10"/>
                  <g stroke="#573c2b" strokeWidth="3">
                    <g transform="translate(38 92)">
                      <rect x="0" y="30" width="160" height="118" rx="12" fill="#f2b632"/>
                      <rect x="15" y="12" width="30" height="24" rx="9" fill="#ffd66b"/><rect x="65" y="12" width="30" height="24" rx="9" fill="#ffd66b"/><rect x="115" y="12" width="30" height="24" rx="9" fill="#ffd66b"/>
                      <text x="80" y="82" textAnchor="middle" fill="#3e3426" stroke="none" fontSize="16" fontWeight="900">AI CLAIM</text>
                      <text x="80" y="108" textAnchor="middle" fill="#3e3426" stroke="none" fontSize="12" fontWeight="800">"IT WORKS"</text>
                    </g>
                    <g transform="translate(250 55)">
                      <rect x="0" y="25" width="145" height="78" rx="10" fill="#2878b8"/>
                      <rect x="12" y="8" width="28" height="22" rx="8" fill="#58a3d8"/><rect x="58" y="8" width="28" height="22" rx="8" fill="#58a3d8"/><rect x="104" y="8" width="28" height="22" rx="8" fill="#58a3d8"/>
                      <text x="72" y="72" textAnchor="middle" fill="#fff" stroke="none" fontSize="13" fontWeight="900">SOURCE CODE</text>
                    </g>
                    <g transform="translate(250 205)">
                      <rect x="0" y="25" width="145" height="78" rx="10" fill="#2f914d"/>
                      <rect x="12" y="8" width="28" height="22" rx="8" fill="#65bd7b"/><rect x="58" y="8" width="28" height="22" rx="8" fill="#65bd7b"/><rect x="104" y="8" width="28" height="22" rx="8" fill="#65bd7b"/>
                      <text x="72" y="72" textAnchor="middle" fill="#fff" stroke="none" fontSize="13" fontWeight="900">TESTS / CI</text>
                    </g>
                    <g transform="translate(445 108)">
                      <rect x="0" y="28" width="155" height="112" rx="12" fill="#7a54a3"/>
                      <rect x="14" y="10" width="28" height="22" rx="8" fill="#a88bc6"/><rect x="63" y="10" width="28" height="22" rx="8" fill="#a88bc6"/><rect x="112" y="10" width="28" height="22" rx="8" fill="#a88bc6"/>
                      <text x="77" y="78" textAnchor="middle" fill="#fff" stroke="none" fontSize="15" fontWeight="900">EVIDENCE</text>
                      <text x="77" y="101" textAnchor="middle" fill="#eee5f7" stroke="none" fontSize="11" fontWeight="800">SUPPORTED?</text>
                    </g>
                  </g>
                  <g fill="#4a5568" fontSize="12" fontWeight="900">
                    <text x="320" y="25" textAnchor="middle">CLAIM → SOURCE → VERIFICATION</text>
                    <text x="320" y="335" textAnchor="middle">EVIDENCE · TRACEABILITY · LIMITS</text>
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
                  <rect x="0" y="255" width="640" height="105" fill="#78909c"/>
                  <path d="M250 175 L390 175" stroke="#37474f" strokeWidth="8" strokeDasharray="8 6"/>
                  <g transform="translate(65 80)" stroke="#1b4332" strokeWidth="2">
                    <rect x="0" y="24" width="185" height="155" rx="10" fill="#2d6a4f"/>
                    <text x="92" y="95" textAnchor="middle" fill="#fff" stroke="none" fontSize="15" fontWeight="900">ППО «ТЕРРИТОРИЯ»</text>
                    <text x="92" y="120" textAnchor="middle" fill="#d8f3dc" stroke="none" fontSize="11" fontWeight="800">ORACLE · CORE_* · SOAP</text>
                  </g>
                  <g transform="translate(390 105)" stroke="#1a237e" strokeWidth="2">
                    <rect x="0" y="24" width="185" height="130" rx="10" fill="#283593"/>
                    <text x="92" y="88" textAnchor="middle" fill="#fff" stroke="none" fontSize="15" fontWeight="900">АРМ «ДЕШИФРАТОР»</text>
                    <text x="92" y="112" textAnchor="middle" fill="#c5cae9" stroke="none" fontSize="11" fontWeight="800">WPF · SQLITE · MRZ</text>
                  </g>
                  <text x="320" y="34" textAnchor="middle" fill="#1b4332" fontSize="12" fontWeight="900">ENTERPRISE CONTOUR &amp; WORKSTATION</text>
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
              <h6>{copy.tasks}</h6>
              <ul>{project.tasks.map((task) => <li key={task}>{task}</li>)}</ul>
              <div className="lego-plain">
                <span>{copy.plain}</span>
                <p>{project.plain}</p>
              </div>
              {project.url ? (
                <a className="lego-project-link" href={project.url} target="_blank" rel="noopener noreferrer">{language === 'ru' ? 'Открыть живой проект' : 'Open live project'} ↗</a>
              ) : (
                <span className="lego-project-link lego-project-status">{project.status}</span>
              )}

              {project.repoUrl && (
                <a className="lego-project-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  {language === 'ru' ? 'Репозиторий GitHub' : 'GitHub repository'} ↗
                </a>
              )}
              {project.ciUrl && (
                <a className="lego-project-link" href={project.ciUrl} target="_blank" rel="noopener noreferrer">
                  {language === 'ru' ? 'Результат CI' : 'CI result'} ↗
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
