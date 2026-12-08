import { useState } from 'react';
import './PortfolioShowcase.css';

const PROJECTS = {
  ru: [
    {
      number: '01',
      title: 'API Documentation & Integration Analysis',
      url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
      repoUrl: 'https://github.com/ekatmoz88-alt/api-docs-portfolio-v2',
      subtitle: 'Как детали обмениваются друг с другом',
      illustration: 'api-exchange',
      alt: 'Два набора LEGO, соединённые для обмена деталями',
      intro: 'Два набора LEGO — машина и робот. Чтобы они работали вместе, нужно понять, как соединить их детали и организовать обмен.',
      tasks: ['Описываю правила взаимодействия API.', 'Проверяю структуру запросов и ответов.', 'Работаю с данными PostgreSQL.', 'Описываю сценарии обмена информацией.'],
      plain: 'Объясняю, как соединить две программы, чтобы они правильно обменивались данными.',
    },
    {
      number: '02',
      title: 'Oracle Global11',
      url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/',
      repoUrl: 'https://github.com/ekatmoz88-alt/global11-demo-data-platform',
      subtitle: 'Как разобрать большой ящик LEGO',
      illustration: 'data-organizer',
      alt: 'Отсортированные детали LEGO в органайзере',
      intro: 'Большой набор деталей нужно разобрать и систематизировать: определить, какие элементы есть, для чего они нужны и как связаны.',
      tasks: ['Изучаю структуру базы данных Oracle.', 'Описываю таблицы и связи между ними.', 'Составляю словарь данных.', 'Разбираю структуру данных для OLAP.'],
      plain: 'Создаю каталог данных, по которому можно понять состав базы и связи между её элементами.',
    },
    {
      number: '03',
      title: 'ППО «Территория» и АРМ «Дешифратор»',
      url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      subtitle: 'Как устроена большая система',
      illustration: 'territory-city',
      alt: 'Город из LEGO с соединёнными зданиями и дорогами',
      intro: 'Большой город LEGO состоит из зданий, дорог, станций и других элементов. Так же устроено ППО «Территория»: его модули выполняют разные задачи, но связаны между собой. Отдельно рассмотрено АРМ «Дешифратор» — автономное рабочее место со своей логикой и локальным хранением данных.',
      tasks: ['Изучаю структуру ППО «Территория» и границы его подсистем.', 'Анализирую структуры данных Oracle и таблицы CORE_*.', 'Описываю взаимодействие компонентов и SOAP-интерфейсы.', 'Отдельно рассматриваю АРМ «Дешифратор», его локальное хранилище SQLite и работу с электронными досье.'],
      plain: 'Показываю, из каких частей состоит ППО «Территория», как они связаны и чем отдельно занимается АРМ «Дешифратор».',
    },
    {
      number: '04',
      title: 'Architecture Case Studies',
      url: './architecture-case-studies.html',
      subtitle: 'Как изучать готовые конструкции',
      illustration: 'architecture-models',
      alt: 'Несколько архитектурных моделей LEGO',
      intro: 'Несколько готовых LEGO-моделей — дом, мост, автомобиль и башня. Каждую можно разобрать, чтобы понять её устройство и принципы сборки.',
      tasks: ['Изучаю структуру программных систем.', 'Разбираю связи между компонентами.', 'Создаю архитектурные схемы.', 'Описываю принципы работы систем.'],
      plain: 'Исследую архитектуру готовых систем и наглядно показываю, как они устроены.',
    },
    {
      number: '05',
      title: 'Network Schedule Documentation',
      url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/',
      repoUrl: 'https://github.com/ekatmoz88-alt/network-schedule-docs',
      subtitle: 'Собери сеть. Соедини компьютеры. Передай сообщения.',
      illustration: 'network',
      alt: 'LEGO-сеть: узлы соединены каналами с центральным коммутатором, по каналам передаются пакеты',
      intro: 'Представь LEGO-город, в котором компьютеры — это домики, провода — дороги, а сообщения — маленькие машинки. Я показываю, как соединить все части сети и организовать движение сообщений, чтобы они находили правильный путь и не мешали друг другу.',
      tasks: ['Описываю топологию SpaceWire и Ethernet.', 'Разбираю передачу пакетов и wormhole routing.', 'Анализирую условия возникновения deadlock.', 'Проверяю распределение и конфликты временных слотов.'],
      plain: 'Показываю, как узлы обмениваются пакетами через коммутатор и как расписание помогает избежать блокировок.',
    },
    {
      number: '06',
      title: 'QuietGridLabs C4 Editor',
      url: 'https://ekatmoz88-alt.github.io/quietgridlabs-c4-editor/',
      repoUrl: 'https://github.com/ekatmoz88-alt/quietgridlabs-c4-editor',
      subtitle: 'Как утята помогают увидеть связи в системе',
      illustration: 'ducks',
      alt: 'Жёлтые LEGO-утята соединены линиями и стрелками, показывающими связи между элементами архитектуры',
      intro: 'Представь, что каждый утёнок — отдельная часть системы. У каждого своя задача, но все они связаны: один передаёт информацию другому, а вместе они выполняют общую работу.',
      tasks: ['Размещаю элементы архитектуры как отдельные блоки.', 'Показываю связи и направления взаимодействия.', 'Использую уровни C4 для разных видов схем.', 'Делаю сложную структуру понятной с первого взгляда.'],
      plain: 'Показываю, какие части есть в системе, за что они отвечают и как взаимодействуют друг с другом.',
    },
    {
      number: '07',
      title: 'UMMS SOAP Reference',
      url: 'https://umms-soap-reference.vercel.app/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      subtitle: 'Как устроен старый SOAP-интерфейс',
      illustration: 'api-exchange',
      alt: 'Схема обмена данными между SOAP-клиентом и сервисом',
      intro: 'Исследую исторический .NET SOAP proxy UMMS, восстанавливаю структуру доступных операций и оформляю найденные сведения в отдельный справочник.',
      tasks: ['Разобрала 9 операций SOAP-клиента по generated proxy.', 'Подтвердила отдельную операцию getCountryDictionary и тип dictionary.', 'Сгруппировала поля-маркеры, не выдавая их за самостоятельные справочники.', 'Проверила компиляцию и создание .NET 8 клиента с локальным тестовым endpoint; реальный вызов UMMS не подтверждён.'],
      plain: 'Показываю, какие SOAP-команды найдены, что они возвращают и какие части контракта пока нельзя подтвердить.',
    },
    {
      number: '08',
      title: 'Agentic AI Workbench',
      repoUrl: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench',
      subtitle: 'Как собрать команду LEGO-роботов, которая умеет работать вместе',
      illustration: 'agent-workbench',
      alt: 'LEGO-блоки Analyst, Architect, Developer, Technical Writer и QA соединены в команду AI-агентов',
      intro: 'В мастерской LEGO каждый робот отвечает за свою часть работы. В Agentic AI Workbench пять специализированных агентов последовательно анализируют задачу, проектируют решение, готовят план реализации, документацию и проверку.',
      tasks: ['Реализованы пять специализированных агентов: Analyst, Architect, Developer, Technical Writer и QA.', 'Поддерживаются детерминированный demo-режим, локальная модель Ollama и удалённый LLM API.', 'Типизированные результаты передаются между этапами рабочего процесса.', 'AI Evaluation Lab проверяет ответы на тестовых задачах; автоматическая оценка не заменяет ручную проверку.'],
      plain: 'Это работающий прототип команды ИИ-агентов. Он выполняет этапы задачи по очереди и проверяет подготовленные результаты.',
      status: 'Прототип реализован · в разработке',
    },
    {
      number: '09',
      title: 'Film Optics Analyzer · RefractiveIndex.INFO',
      repoUrl: 'https://github.com/ekatmoz88-alt/film-optics-analyzer',
      subtitle: 'Собираем оптическое покрытие из LEGO-слоёв',
      illustration: 'optical-coating',
      alt: 'Цветные LEGO-слои тонкоплёночного оптического покрытия на подложке',
      intro: 'Новый этап проекта: подключить научную базу оптических материалов и научиться рассчитывать, как свет отражается и проходит через многослойное покрытие.',
      tasks: ['Загрузить базу RefractiveIndex.INFO.', 'Преобразовать YAML-данные в модель программы.', 'Сохранить авторов, источники и диапазоны длин волн.', 'Добавить поиск и выбор материала в GUI.', 'Рассчитать спектры отражения и пропускания покрытия.'],
      plain: 'Каждый LEGO-слой — это материал с собственными оптическими свойствами. Программа соберёт слои и рассчитает, как они работают вместе.',
      status: 'ACTION · запланировано на следующий этап',
      action: true,
    },
    {
      number: '10',
      title: 'Film Optics Analyzer',
      url: 'https://github.com/ekatmoz88-alt/film-optics-analyzer/releases/tag/v1.0.0',
      repoUrl: 'https://github.com/ekatmoz88-alt/film-optics-analyzer',
      urlLabel: 'Открыть релиз v1.0.0',
      subtitle: 'Расчёт оптики многослойных тонких плёнок',
      illustration: 'optics',
      alt: 'Свет проходит через несколько тонких оптических слоёв',
      intro: 'Python-приложение для расчёта оптических характеристик многослойных тонкоплёночных структур. Проект включает обработку файлов FilmMgr и настольное графическое приложение.',
      tasks: ['Читаю и разбираю файлы FilmMgr в формате .dan.', 'Рассчитываю спектральные коэффициенты отражения R, пропускания T и поглощения A.', 'Использую контрольный пример для регрессионного сравнения результатов.', 'Публикую Python-дистрибутивы и отдельные сборки GUI для Linux и Windows.'],
      plain: 'Программа рассчитывает, как свет отражается, проходит через тонкие слои и поглощается ими.',
    }
  ],
  en: [
    {
      number: '01',
      title: 'API Documentation & Integration Analysis',
      url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
      repoUrl: 'https://github.com/ekatmoz88-alt/api-docs-portfolio-v2',
      subtitle: 'How separate parts exchange information',
      illustration: 'api-exchange',
      alt: 'Two LEGO sets connected to exchange parts',
      intro: 'Imagine two LEGO sets: a car and a robot. To make them work together, you need to understand how their parts connect and how information is exchanged.',
      tasks: ['Describe API interaction rules.', 'Review request and response structures.', 'Work with PostgreSQL data.', 'Document information-exchange scenarios.'],
      plain: 'I explain how to connect two applications so they can exchange data correctly.',
    },
    {
      number: '02',
      title: 'Oracle Global11',
      url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/',
      repoUrl: 'https://github.com/ekatmoz88-alt/global11-demo-data-platform',
      subtitle: 'Sorting out a large box of LEGO',
      illustration: 'data-organizer',
      alt: 'LEGO bricks sorted in an organizer',
      intro: 'A large collection of pieces needs to be sorted and organized: identify what is available, what each piece is for, and how the pieces relate.',
      tasks: ['Explore the Oracle database structure.', 'Document tables and relationships.', 'Build a data dictionary.', 'Analyze data structures for OLAP.'],
      plain: 'I create a data catalogue that explains what the database contains and how its elements are related.',
    },
    {
      number: '03',
      title: 'PPO Territory & ARM Deshifrator',
      url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      subtitle: 'Как устроена большая система',
      illustration: 'territory-city',
      alt: 'Connected LEGO city with buildings and roads',
      intro: 'A large LEGO city consists of buildings, roads, stations, and connected districts. The PPO Territory and ARM Deshifrator contour works the same way: the enterprise system and the standalone workstation serve distinct roles while exchanging data under strict rules.',
      tasks: ['Define subsystem responsibilities and runtime boundaries.', 'Analyze component relationships and exchange formats.', 'Investigate database structures and table dictionaries.', 'Document system interactions and SOAP interfaces.', 'Separately analyze ARM Deshifrator: its features, local storage, and dossier workflows.'],
      plain: 'I show how the PPO Territory contour is structured, how its parts interact, and how the standalone ARM Deshifrator works.',
    },
    {
      number: '04',
      title: 'Architecture Case Studies',
      url: './architecture-case-studies.html',
      subtitle: 'Studying completed structures',
      illustration: 'architecture-models',
      alt: 'Several LEGO architecture models',
      intro: 'Several completed LEGO models — a house, a bridge, a car and a tower. Each can be examined to understand its structure and design principles.',
      tasks: ['Study software system structures.', 'Analyze relationships between components.', 'Create architecture diagrams.', 'Describe how systems work.'],
      plain: 'I examine existing system architectures and show how they are structured.',
    },
    {
      number: '05',
      title: 'Network Schedule & Technical Documentation',
      url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/',
      repoUrl: 'https://github.com/ekatmoz88-alt/network-schedule-docs',
      subtitle: 'Build a network. Connect the computers. Deliver the messages.',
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
      subtitle: 'Ducklings make system relationships easy to see',
      illustration: 'ducks',
      alt: 'Yellow LEGO ducklings connected by lines and arrows that show architecture relationships',
      intro: 'Imagine each duckling as one part of a system. Each has its own job, but they are connected: one passes information to another, and together they do a bigger job.',
      tasks: ['Place architecture elements as separate building blocks.', 'Show relationships and directions of interaction.', 'Use C4 levels for different diagram views.', 'Make complex structures easy to understand at a glance.'],
      plain: 'I show which parts make up a system, what each part does and how they work together.',
    },
    {
      number: '07',
      title: 'UMMS SOAP Reference',
      url: 'https://umms-soap-reference.vercel.app/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      subtitle: 'Understanding a legacy SOAP interface',
      illustration: 'api-exchange',
      alt: 'Diagram of data exchange between a SOAP client and service',
      intro: 'I investigate the historical UMMS .NET SOAP proxy, map the available operations and publish the findings as a focused reference catalogue.',
      tasks: ['Reviewed 9 SOAP operations in the generated proxy.', 'Confirmed the getCountryDictionary operation and dictionary type.', 'Separated model fields from independently confirmed dictionaries.', 'Verified .NET 8 client compilation and creation with a local test endpoint; a live UMMS call remains unverified.'],
      plain: 'I explain which SOAP operations were found, what their contracts show and what still lacks evidence.',
    },
    {
      number: '08',
      title: 'Agentic AI Workbench',
      repoUrl: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench',
      subtitle: 'How to build a LEGO team of robots that work together',
      illustration: 'agent-workbench',
      alt: 'LEGO blocks representing Analyst, Architect, Developer, Technical Writer and QA agents',
      intro: 'In a LEGO workshop, each robot handles one part of the job. Agentic AI Workbench coordinates five specialist agents that analyze a task, design a solution, prepare an implementation plan, write documentation and review the result.',
      tasks: ['Implements five specialist agents: Analyst, Architect, Developer, Technical Writer and QA.', 'Supports deterministic demo, local Ollama and remote LLM API modes.', 'Passes typed workflow artifacts between agent stages.', 'Includes an AI Evaluation Lab; automated scores are an initial screen, not a replacement for human review.'],
      plain: 'This is a working multi-agent prototype. It runs task stages in sequence and reviews the prepared outputs.',
      status: 'Prototype implemented · in development',
    },
    {
      number: '09',
      title: 'Film Optics Analyzer · RefractiveIndex.INFO',
      repoUrl: 'https://github.com/ekatmoz88-alt/film-optics-analyzer',
      subtitle: 'Build an optical coating from LEGO layers',
      illustration: 'optical-coating',
      alt: 'Colorful LEGO layers of a thin-film optical coating on a substrate',
      intro: 'Next project stage: connect a scientific optical-materials database and calculate how light reflects from and passes through a multilayer coating.',
      tasks: ['Load the RefractiveIndex.INFO database.', 'Convert YAML data into the application model.', 'Preserve authors, references and wavelength ranges.', 'Add material search and selection to the GUI.', 'Calculate coating reflectance and transmittance spectra.'],
      plain: 'Each LEGO layer represents a material with its own optical properties. The program combines the layers and calculates how they work together.',
      status: 'ACTION · planned for the next development stage',
      action: true,
    },
    {
      number: '10',
      title: 'Film Optics Analyzer',
      url: 'https://github.com/ekatmoz88-alt/film-optics-analyzer/releases/tag/v1.0.0',
      repoUrl: 'https://github.com/ekatmoz88-alt/film-optics-analyzer',
      urlLabel: 'Open v1.0.0 release',
      subtitle: 'Optical analysis of multilayer thin films',
      illustration: 'optics',
      alt: 'Light passing through several thin optical layers',
      intro: 'A Python application for calculating the optical properties of multilayer thin-film structures. The project includes FilmMgr file support and a desktop graphical application.',
      tasks: ['Parse FilmMgr .dan project files.', 'Calculate spectral reflectance R, transmittance T and absorption A.', 'Use a reference case for regression comparison.', 'Publish Python distributions and standalone GUI builds for Linux and Windows.'],
      plain: 'The application calculates how light is reflected, transmitted and absorbed by thin layers.',
    }
  ],
};

const COPY = {
  ru: {
    eyebrow: 'ПОРТФОЛИО · СИСТЕМНЫЙ АНАЛИЗ · ТЕХНИЧЕСКОЕ ПИСАТЕЛЬСТВО',
    title: 'Изучаю системы. Объясняю, как они устроены.',
    intro: 'Я анализирую программы, API, интеграции и базы данных. Разбираю связи между компонентами, восстанавливаю недостающую документацию и превращаю техническую информацию в понятные схемы и инструкции.',
    section: '9 проектов + 1 ACTION-задача',

    note: 'LEGO — визуальная метафора. Ниже описаны реальные задачи.',
    tasks: 'Что я делаю в проекте',
    plain: 'Простыми словами',
    closingTitle: 'Что объединяет эти проекты',
    closing: 'Найти элементы системы → понять назначение каждого → разобраться в связях → проверить логику работы → описать результат. Я изучаю устройство систем, анализирую их компоненты и связи, проверяю логику работы и создаю документацию, по которой другим специалистам проще понимать, поддерживать и развивать программное обеспечение.',
  },
  en: {
    eyebrow: 'PORTFOLIO · SYSTEMS ANALYSIS · TECHNICAL WRITING',
    title: 'I investigate systems and explain how they work.',
    intro: 'I analyze software, APIs, integrations and databases. I examine component relationships, reconstruct missing documentation and turn technical information into clear diagrams and instructions.',
    section: '9 projects + 1 ACTION task',

    note: 'LEGO is a visual metaphor. The descriptions below reflect the actual project work.',
    tasks: 'What I do in each project',
    plain: 'In simple terms',
    closingTitle: 'What connects these projects',
    closing: 'Identify system elements → understand each element’s purpose → map relationships → verify behavior → document the result. I investigate how systems are built, analyze their components and connections, verify how they work and create documentation that helps other specialists understand, maintain and extend the software.',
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
