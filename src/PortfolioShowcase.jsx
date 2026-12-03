import { useState } from 'react';
import './PortfolioShowcase.css';

const PROJECTS = {
  ru: [
    {
      number: '01',
      title: 'API Documentation & Integration Analysis',
      url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
      subtitle: 'Как детали обмениваются друг с другом',
      image: 'https://images.openai.com/static-rsc-4/Y3LWQd28UpmfNb0k3_DT-uE1f7Xa8sFzBIv8S2Jutndo_yOdnshrS7HY5V5Wsgx9HornqbFVewGXLRjgucfAqe5VOKyJIZc_NziZN5-oXg9MqSwLjeKIxlKaXxjGagKap50UmnHHxdZvax3MgqnWmM0HxsGDqctrNf6-QwOY_0ovln60ibhilucGfSZSqnWX?purpose=fullsize',
      alt: 'Два набора LEGO, соединённые для обмена деталями',
      intro: 'Два набора LEGO — машина и робот. Чтобы они работали вместе, нужно понять, как соединить их детали и организовать обмен.',
      tasks: ['Описываю правила взаимодействия API.', 'Проверяю структуру запросов и ответов.', 'Работаю с данными PostgreSQL.', 'Описываю сценарии обмена информацией.'],
      plain: 'Объясняю, как соединить две программы, чтобы они правильно обменивались данными.',
    },
    {
      number: '02',
      title: 'Oracle Global11',
      url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/',
      subtitle: 'Как разобрать большой ящик LEGO',
      image: 'https://images.openai.com/static-rsc-4/z1h0LEC8VwSHq1e_F5kSsiPmMEyqZwr9m25LOPhsTdsl0S8Oh5rHzv0r9xdSP0cLVJr4bFLmKKJzMw2mH6NTxsthig8Ipy3M7ATS_GwJjpC5SFLyC2Hkg9nAH5UDn2pUq8xB80ExIpKZiXL58tcaEuevb-7fDdj9j-mrjy0Z6Mbm4WdIHo6P_B7N6qMieOHe?purpose=fullsize',
      alt: 'Отсортированные детали LEGO в органайзере',
      intro: 'Большой набор деталей нужно разобрать и систематизировать: определить, какие элементы есть, для чего они нужны и как связаны.',
      tasks: ['Изучаю структуру базы данных Oracle.', 'Описываю таблицы и связи между ними.', 'Составляю словарь данных.', 'Разбираю структуру данных для OLAP.'],
      plain: 'Создаю каталог данных, по которому можно понять состав базы и связи между её элементами.',
    },
    {
      number: '03',
      title: 'ППО «Территория»',
      url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
      subtitle: 'Как устроена большая система',
      image: 'https://images.openai.com/static-rsc-4/RT_iGTLpGXGaf54zXVL4j8V0FzTZ2_wo81akRoo1JQpnl_2oXXDEDMqdQQ60IDi3TBjZjehY99o_MX9UYWyC42yTk7FjEeL5mOSmoz4dMlH6nclHiz8brJP5sSC1oxbWO7Ur3l07r5rq82sHBhxWQ8s7_y3Qfn75MpLh4V6Xdce-slYPoYXBV5nhvG67SIvh?purpose=fullsize',
      alt: 'Город из LEGO с соединёнными зданиями и дорогами',
      intro: 'Большой город LEGO состоит из зданий, дорог, станций и других элементов. Так же устроено ППО «Территория»: его модули выполняют разные задачи, но связаны между собой. «Дешифратор» — один из таких модулей.',
      tasks: ['Разбираю назначение модулей системы.', 'Изучаю связи между компонентами.', 'Исследую структуру базы данных.', 'Описываю взаимодействие частей системы.', 'Отдельно разбираю устройство «Дешифратора»: его функции, данные и взаимодействие внутренних частей.'],
      plain: 'Показываю, из каких частей состоит ППО «Территория», как они связаны и как работает модуль «Дешифратор».',
    },
    {
      number: '04',
      title: 'Architecture Case Studies',
      url: 'https://github-profile-dashboard-vite.vercel.app/architecture-case-studies.html',
      subtitle: 'Как изучать готовые конструкции',
      image: 'https://images.openai.com/static-rsc-4/Pw_G-xf5qgKmMlm1jmOd9Okk9zOho-COByJ10_H2fUazNFq_S1smZUBzvdhcwN2WRtBMFT_wdRktnS7zVgfkMcbZnIsfPn3z086x6AVNWBVxKIjpuCjCNefHPJuDEohAuCW7kV2Yr2K8XgMFEh1KGQgiBSv_TF1MJtgzO_1h1D3ZewQWuXgg3PyMFGPSV0xM?purpose=fullsize',
      alt: 'Несколько архитектурных моделей LEGO',
      intro: 'Несколько готовых LEGO-моделей — дом, мост, автомобиль и башня. Каждую можно разобрать, чтобы понять её устройство и принципы сборки.',
      tasks: ['Изучаю структуру программных систем.', 'Разбираю связи между компонентами.', 'Создаю архитектурные схемы.', 'Описываю принципы работы систем.'],
      plain: 'Исследую архитектуру готовых систем и наглядно показываю, как они устроены.',
    },
    {
      number: '07',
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
      subtitle: 'Инструмент для сборки архитектурных схем',
      image: 'https://images.openai.com/static-rsc-4/Y4Myy70jrKeJxswmkJiGZb4cx6_I8B8ML43hN5Jr2jm5zg847vEZXbx759hyc_-G6LOHo30FwZBmKMRMyvoSl_Sw5wa9BCWkuSjbDI90bfF2X31lw0vp9Ei6Jf7-Vr1HjKBjWvJPZS7wZf_Lx1sa_zYs01Zp2Q9m1FcP-DCMa9SR0OEw4aU31PAGNGXy1MZ?purpose=fullsize',
      alt: 'План города LEGO из модулей и соединений',
      intro: 'Сначала для LEGO-города создают план: размещают здания и прокладывают дороги. Для этого нужен удобный инструмент, который помогает расставлять блоки и соединять их.',
      tasks: ['Разрабатываю редактор архитектурных схем.', 'Использую модель C4.', 'Добавляю элементы и связи между ними.', 'Делаю устройство программных систем наглядным.'],
      plain: 'Создаю инструмент, с помощью которого архитектуру системы можно собрать из отдельных блоков.',
    },
    {
      number: '08',
      title: 'ICAO MRTD & ePassport Documentation',
      url: 'https://ekatmoz88-alt.github.io/icao-mrtd-documentation/',
      subtitle: 'Как персонализировать документ и проверить его подлинность',
      image: `${import.meta.env.BASE_URL}images/icao-epassport-card.svg`,
      alt: 'Паспорт и идентификационная карта с чипом и машиносчитываемой зоной MRZ',
      intro: 'Представь паспорт как собранный LEGO-набор: данные, защитные элементы, оборудование и программные модули должны работать согласованно. Документация показывает, как устроен комплекс персонализации пластиковых карт и документов с MRZ и как проверяется доверие к электронному паспорту.',
      tasks: ['Описываю архитектуру комплекса персонализации пластиковых карт и документов с MRZ.', 'Разбираю взаимодействие интерфейса, очереди заданий, модулей персонализации и оборудования.', 'Документирую работу лазера YLPM, транспорта CIM 2000, принтеров Evolis/HDP600 и ABBYY Passport Reader SDK.', 'Объясняю ICAO PKD и цепочку доверия ePassport: CSCA, DSC, SOD и CRL.', 'Описываю Master Lists, Link Certificates и модель угроз.'],
      plain: 'Показываю, как данные превращаются в персонализированный документ и как система проверяет электронный паспорт.',
    },
  ],
  en: [
    {
      number: '01',
      title: 'API Documentation & Integration Analysis',
      url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
      subtitle: 'How separate parts exchange information',
      image: 'https://images.openai.com/static-rsc-4/Y3LWQd28UpmfNb0k3_DT-uE1f7Xa8sFzBIv8S2Jutndo_yOdnshrS7HY5V5Wsgx9HornqbFVewGXLRjgucfAqe5VOKyJIZc_NziZN5-oXg9MqSwLjeKIxlKaXxjGagKap50UmnHHxdZvax3MgqnWmM0HxsGDqctrNf6-QwOY_0ovln60ibhilucGfSZSqnWX?purpose=fullsize',
      alt: 'Two LEGO sets connected to exchange parts',
      intro: 'Imagine two LEGO sets: a car and a robot. To make them work together, you need to understand how their parts connect and how information is exchanged.',
      tasks: ['Describe API interaction rules.', 'Review request and response structures.', 'Work with PostgreSQL data.', 'Document information-exchange scenarios.'],
      plain: 'I explain how to connect two applications so they can exchange data correctly.',
    },
    {
      number: '02',
      title: 'Oracle Global11',
      url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/',
      subtitle: 'Sorting out a large box of LEGO',
      image: 'https://images.openai.com/static-rsc-4/z1h0LEC8VwSHq1e_F5kSsiPmMEyqZwr9m25LOPhsTdsl0S8Oh5rHzv0r9xdSP0cLVJr4bFLmKKJzMw2mH6NTxsthig8Ipy3M7ATS_GwJjpC5SFLyC2Hkg9nAH5UDn2pUq8xB80ExIpKZiXL58tcaEuevb-7fDdj9j-mrjy0Z6Mbm4WdIHo6P_B7N6qMieOHe?purpose=fullsize',
      alt: 'LEGO bricks sorted in an organizer',
      intro: 'A large collection of pieces needs to be sorted and organized: identify what is available, what each piece is for, and how the pieces relate.',
      tasks: ['Explore the Oracle database structure.', 'Document tables and relationships.', 'Build a data dictionary.', 'Analyze data structures for OLAP.'],
      plain: 'I create a data catalogue that explains what the database contains and how its elements are related.',
    },
    {
      number: '03',
      title: 'ППО «Территория»',
      url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
      subtitle: 'Как устроена большая система',
      image: 'https://images.openai.com/static-rsc-4/RT_iGTLpGXGaf54zXVL4j8V0FzTZ2_wo81akRoo1JQpnl_2oXXDEDMqdQQ60IDi3TBjZjehY99o_MX9UYWyC42yTk7FjEeL5mOSmoz4dMlH6nclHiz8brJP5sSC1oxbWO7Ur3l07r5rq82sHBhxWQ8s7_y3Qfn75MpLh4V6Xdce-slYPoYXBV5nhvG67SIvh?purpose=fullsize',
      alt: 'Connected LEGO city with buildings and roads',
      intro: 'Большой город LEGO состоит из зданий, дорог, станций и других элементов. Так же устроено ППО «Территория»: его модули выполняют разные задачи, но связаны между собой. «Дешифратор» — один из таких модулей.',
      tasks: ['Разбираю назначение модулей системы.', 'Изучаю связи между компонентами.', 'Исследую структуру базы данных.', 'Описываю взаимодействие частей системы.', 'Отдельно разбираю устройство «Дешифратора»: его функции, данные и взаимодействие внутренних частей.'],
      plain: 'Показываю, из каких частей состоит ППО «Территория», как они связаны и как работает модуль «Дешифратор».',
    },
    {
      number: '05',
      title: 'Architecture Case Studies',
      url: 'https://github-profile-dashboard-vite.vercel.app/architecture-case-studies.html',
      subtitle: 'Studying completed structures',
      image: 'https://images.openai.com/static-rsc-4/Pw_G-xf5qgKmMlm1jmOd9Okk9zOho-COByJ10_H2fUazNFq_S1smZUBzvdhcwN2WRtBMFT_wdRktnS7zVgfkMcbZnIsfPn3z086x6AVNWBVxKIjpuCjCNefHPJuDEohAuCW7kV2Yr2K8XgMFEh1KGQgiBSv_TF1MJtgzO_1h1D3ZewQWuXgg3PyMFGPSV0xM?purpose=fullsize',
      alt: 'Several LEGO architecture models',
      intro: 'Several completed LEGO models — a house, a bridge, a car and a tower. Each can be examined to understand its structure and design principles.',
      tasks: ['Study software system structures.', 'Analyze relationships between components.', 'Create architecture diagrams.', 'Describe how systems work.'],
      plain: 'I examine existing system architectures and show how they are structured.',
    },
    {
      number: '07',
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
      subtitle: 'A tool for building architecture diagrams',
      image: 'https://images.openai.com/static-rsc-4/Y4Myy70jrKeJxswmkJiGZb4cx6_I8B8ML43hN5Jr2jm5zg847vEZXbx759hyc_-G6LOHo30FwZBmKMRMyvoSl_Sw5wa9BCWkuSjbDI90bfF2X31lw0vp9Ei6Jf7-Vr1HjKBjWvJPZS7wZf_Lx1sa_zYs01Zp2Q9m1FcP-DCMa9SR0OEw4aU31PAGNGXy1MZ?purpose=fullsize',
      alt: 'LEGO city plan made of connected modules',
      intro: 'A LEGO city starts with a plan: place buildings and connect them with roads. A dedicated tool makes it easier to position blocks and define connections.',
      tasks: ['Develop an architecture-diagram editor.', 'Use the C4 model.', 'Add elements and relationships.', 'Make software architecture easier to understand visually.'],
      plain: 'I build a tool that lets people assemble software architecture diagrams from individual blocks.',
    },
    {
      number: '08',
      title: 'ICAO MRTD & ePassport Documentation',
      url: 'https://ekatmoz88-alt.github.io/icao-mrtd-documentation/',
      subtitle: 'How a document is personalized and its authenticity verified',
      image: `${import.meta.env.BASE_URL}images/icao-epassport-card.svg`,
      alt: 'Passport and identity card with a chip and machine-readable zone',
      intro: 'Think of a passport as a LEGO set: data, security features, equipment and software modules must work together. This documentation explains the plastic-card and MRZ document personalization complex, as well as the trust model used to verify an electronic passport.',
      tasks: ['Document the architecture of the plastic-card and MRZ document personalization complex.', 'Explain how the user interface, job queue, personalization modules and equipment interact.', 'Describe the YLPM laser, CIM 2000 transport, Evolis/HDP600 printers and ABBYY Passport Reader SDK.', 'Explain ICAO PKD and the ePassport trust chain: CSCA, DSC, SOD and CRLs.', 'Document Master Lists, Link Certificates and the threat model.'],
      plain: 'I explain how data becomes a personalized document and how an electronic passport is verified.',
    },
  ],
};

const COPY = {
  ru: {
    eyebrow: 'ПОРТФОЛИО · СИСТЕМНЫЙ АНАЛИЗ · ТЕХНИЧЕСКОЕ ПИСАТЕЛЬСТВО',
    title: 'Изучаю системы. Объясняю, как они устроены.',
    intro: 'Я анализирую программы, API, интеграции и базы данных. Разбираю связи между компонентами, восстанавливаю недостающую документацию и превращаю техническую информацию в понятные схемы и инструкции.',
    section: 'Семь проектов — один подход',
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
    section: 'Seven projects — one approach',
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
            className="lego-project-card"
            key={project.number}
            tabIndex={0}
            role="link"
            aria-label={`Open live project: ${project.title}`}
            onClick={(event) => {
              if (event.target.closest('a, button')) return;
              window.open(project.url, '_blank', 'noopener,noreferrer');
            }}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget) return;
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                window.open(project.url, '_blank', 'noopener,noreferrer');
              }
            }}
          >
            <div className="lego-project-image">
              {project.illustration === 'network' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#e9e3dc" />
                  <defs><pattern id="network-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#c9c1b8" /></pattern></defs>
                  <rect width="640" height="360" fill="url(#network-grid)" />
                  <g fill="none" stroke="#647987" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M130 94 L286 164 L490 83 M130 265 L286 196 L490 265" />
                    <path d="M130 94 L130 265 M490 83 L490 265" strokeWidth="5" strokeDasharray="9 10" opacity=".65" />
                  </g>
                  <g fill="#a45b3e" stroke="#8f4e35" strokeWidth="2">
                    <rect x="213" y="126" width="30" height="13" rx="4" transform="rotate(24 228 132)" />
                    <rect x="385" y="112" width="30" height="13" rx="4" transform="rotate(-22 400 118)" />
                    <rect x="360" y="219" width="30" height="13" rx="4" transform="rotate(22 375 225)" />
                  </g>
                  <g>
                    {[[78,55,'A'],[78,230,'B'],[458,44,'C'],[458,230,'D']].map(([x,y,n]) => (
                      <g key={n} transform={`translate(${x} ${y})`}>
                        <rect x="0" y="12" width="104" height="68" rx="9" fill="#fff" stroke="#c9bfb5" strokeWidth="2" />
                        <rect x="10" y="0" width="22" height="16" rx="5" fill="#a45b3e" /><rect x="42" y="0" width="22" height="16" rx="5" fill="#a45b3e" /><rect x="74" y="0" width="22" height="16" rx="5" fill="#a45b3e" />
                        <circle cx="52" cy="45" r="15" fill="#d9e3e7" stroke="#647987" strokeWidth="3" /><circle cx="52" cy="45" r="5" fill="#647987" />
                        <text x="52" y="99" textAnchor="middle" fill="#596b78" fontSize="11" fontWeight="800">NODE {n}</text>
                      </g>
                    ))}
                  </g>
                  <g transform="translate(250 132)">
                    <rect x="0" y="12" width="142" height="88" rx="12" fill="#202a35" stroke="#a45b3e" strokeWidth="4" />
                    <rect x="12" y="0" width="27" height="17" rx="5" fill="#a45b3e" /><rect x="57" y="0" width="27" height="17" rx="5" fill="#a45b3e" /><rect x="102" y="0" width="27" height="17" rx="5" fill="#a45b3e" />
                    <g fill="#e9e3dc"><rect x="18" y="37" width="14" height="14" rx="3" /><rect x="42" y="37" width="14" height="14" rx="3" /><rect x="66" y="37" width="14" height="14" rx="3" /><rect x="90" y="37" width="14" height="14" rx="3" /><rect x="114" y="37" width="14" height="14" rx="3" /></g>
                    <text x="71" y="80" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800" letterSpacing="1">SWITCH</text>
                  </g>
                  <g fill="#a45b3e" stroke="#fff" strokeWidth="2">
                    <rect x="183" y="151" width="23" height="15" rx="3" /><rect x="420" y="165" width="23" height="15" rx="3" /><rect x="304" y="82" width="23" height="15" rx="3" />
                  </g>
                  <text x="320" y="31" textAnchor="middle" fill="#596b78" fontSize="11" fontWeight="800" letterSpacing="1">PACKET ROUTING · NETWORK SCHEDULE</text>
                </svg>
              ) : (
                <img src={project.image} alt={project.alt} loading="lazy" />
              )}
              <span>{project.number}</span>
            </div>
            <div className="lego-project-content">
              <h4><a href={project.url} target="_blank" rel="noopener noreferrer">{project.title} ↗</a></h4>
              <h5>{project.subtitle}</h5>
              <p className="lego-project-intro">{project.intro}</p>
              <h6>{copy.tasks}</h6>
              <ul>{project.tasks.map((task) => <li key={task}>{task}</li>)}</ul>
              <div className="lego-plain">
                <span>{copy.plain}</span>
                <p>{project.plain}</p>
              </div>
              <a className="lego-project-link" href={project.url} target="_blank" rel="noopener noreferrer">{language === 'ru' ? 'Открыть живой проект' : 'Open live project'} ↗</a>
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
