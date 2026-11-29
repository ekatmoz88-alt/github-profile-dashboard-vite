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
      title: 'Территория / Дескриптор / UMMS',
      url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
      subtitle: 'Как устроен большой конструктор',
      image: 'https://images.openai.com/static-rsc-4/RT_iGTLpGXGaf54zXVL4j8V0FzTZ2_wo81akRoo1JQpnl_2oXXDEDMqdQQ60IDi3TBjZjehY99o_MX9UYWyC42yTk7FjEeL5mOSmoz4dMlH6nclHiz8brJP5sSC1oxbWO7Ur3l07r5rq82sHBhxWQ8s7_y3Qfn75MpLh4V6Xdce-slYPoYXBV5nhvG67SIvh?purpose=fullsize',
      alt: 'Город из LEGO с соединёнными зданиями и дорогами',
      intro: 'Большой город LEGO состоит из зданий, дорог, станций и других элементов. Каждый отвечает за свою задачу, но все части должны работать вместе.',
      tasks: ['Разбираю назначение модулей системы.', 'Изучаю связи между компонентами.', 'Исследую структуру базы данных.', 'Описываю взаимодействие частей системы.'],
      plain: 'Показываю, из каких частей состоит система и как они связаны между собой.',
    },
    {
      number: '04',
      title: 'Дешифратор',
      url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/materials/deshifrator/',
      subtitle: 'Как разобраться в отдельном механизме',
      image: 'https://images.openai.com/static-rsc-4/T8GAG4P37vzMnjnZMPbFZe7l-uWOOSeghj5gDZvZoHaDpoy_atrmu4Ubhn4is5Pcj0b_cs8sfsmiV0hUzsrPOL-QYxg53Nf8wi72H51JGu9snR7lZuuSA1IBB0BbawfBDxSBpzYCQe86p9wYacLKbKJIaOQqMX0EbjNwnJkfeQSmzPrWigIYZAwcNhmuT1Yf?purpose=fullsize',
      alt: 'Сложный механизм, собранный из деталей LEGO',
      intro: 'В большом конструкторе есть отдельный сложный механизм. Чтобы понять его работу, нужно изучить детали, их назначение и взаимодействие.',
      tasks: ['Изучаю функции программы.', 'Разбираюсь, какие данные она использует.', 'Исследую взаимодействие её частей.', 'Готовлю техническую документацию.'],
      plain: 'Восстанавливаю понимание устройства отдельного программного модуля и описываю его работу.',
    },
    {
      number: '05',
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
      subtitle: 'Как пакеты проходят через сеть',
      illustration: 'network',
      alt: 'LEGO-сеть: узлы соединены каналами с центральным коммутатором, по каналам передаются пакеты',
      intro: 'Представь четыре LEGO-модуля, соединённые дорожками. Каждый модуль — сетевой узел, центральная большая деталь — коммутатор, а маленькие плитки — пакеты данных. По дорожкам пакеты идут к нужному узлу. В проекте я описываю реальные правила этой передачи для SpaceWire и Ethernet: wormhole routing, расписание временных слотов и ситуации, в которых сеть может заблокироваться (deadlock).',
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
      title: 'Territory / Descriptor / UMMS',
      url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
      subtitle: 'Understanding a large connected system',
      image: 'https://images.openai.com/static-rsc-4/RT_iGTLpGXGaf54zXVL4j8V0FzTZ2_wo81akRoo1JQpnl_2oXXDEDMqdQQ60IDi3TBjZjehY99o_MX9UYWyC42yTk7FjEeL5mOSmoz4dMlH6nclHiz8brJP5sSC1oxbWO7Ur3l07r5rq82sHBhxWQ8s7_y3Qfn75MpLh4V6Xdce-slYPoYXBV5nhvG67SIvh?purpose=fullsize',
      alt: 'Connected LEGO city with buildings and roads',
      intro: 'A LEGO city includes buildings, roads, stations and other elements. Each has its own purpose, but all parts must work together.',
      tasks: ['Identify the purpose of each system module.', 'Study relationships between components.', 'Investigate the database structure.', 'Document interactions between system parts.'],
      plain: 'I show what a system consists of and how its parts are connected.',
    },
    {
      number: '04',
      title: 'Deshifrator',
      url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/materials/deshifrator/',
      subtitle: 'Understanding one specific mechanism',
      image: 'https://images.openai.com/static-rsc-4/T8GAG4P37vzMnjnZMPbFZe7l-uWOOSeghj5gDZvZoHaDpoy_atrmu4Ubhn4is5Pcj0b_cs8sfsmiV0hUzsrPOL-QYxg53Nf8wi72H51JGu9snR7lZuuSA1IBB0BbawfBDxSBpzYCQe86p9wYacLKbKJIaOQqMX0EbjNwnJkfeQSmzPrWigIYZAwcNhmuT1Yf?purpose=fullsize',
      alt: 'Complex mechanism built from LEGO parts',
      intro: 'A large LEGO build may contain a separate, complex mechanism. To understand how it works, you need to examine its parts, their purpose and how they interact.',
      tasks: ['Study the application functionality.', 'Identify the data it uses.', 'Investigate interactions between its parts.', 'Prepare technical documentation.'],
      plain: 'I reconstruct how a software module is structured and explain how it works.',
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
      title: 'Network Schedule Documentation',
      url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/',
      repoUrl: 'https://github.com/ekatmoz88-alt/network-schedule-docs',
      subtitle: 'How packets move through a network',
      illustration: 'network',
      alt: 'LEGO network: nodes connected through channels to a central switch, with packets in transit',
      intro: 'Imagine four LEGO modules joined by tracks. Each module is a network node, the large central brick is a switch, and the small tiles are data packets. Packets travel along the tracks to the right node. The project documents the real SpaceWire and Ethernet rules behind this model: wormhole routing, time-slot scheduling and the conditions that can block the network (deadlock).',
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
                  <defs>
                    <pattern id="lego-floor" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#eee8df"/><circle cx="14" cy="14" r="1.5" fill="#d7cec2"/></pattern>
                    <linearGradient id="brick-red" x2="0" y2="1"><stop stopColor="#e46b4f"/><stop offset="1" stopColor="#b83e2d"/></linearGradient>
                    <linearGradient id="brick-blue" x2="0" y2="1"><stop stopColor="#5a9fc1"/><stop offset="1" stopColor="#286783"/></linearGradient>
                    <linearGradient id="brick-yellow" x2="0" y2="1"><stop stopColor="#f5ca55"/><stop offset="1" stopColor="#d99b24"/></linearGradient>
                    <linearGradient id="brick-dark" x2="0" y2="1"><stop stopColor="#485968"/><stop offset="1" stopColor="#263744"/></linearGradient>
                    <g id="stud"><ellipse cx="0" cy="0" rx="8" ry="4" fill="#fff" opacity=".28"/><path d="M-8 0v-4c0-2 3-4 8-4s8 2 8 4v4c0 2-3 4-8 4s-8-2-8-4Z" fill="currentColor" stroke="#000" strokeOpacity=".12"/></g>
                  </defs>
                  <rect width="640" height="360" fill="url(#lego-floor)"/>
                  <path d="M0 292 320 205 640 292v68H0Z" fill="#e1d8cc"/>
                  <g fill="none" stroke="#8c9ca2" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M145 111 282 166 495 105M145 249 282 195 495 250"/>
                  </g>
                  <g fill="none" stroke="#d7e4e6" strokeWidth="5" strokeLinecap="round" strokeDasharray="5 13">
                    <path d="M145 111 282 166 495 105M145 249 282 195 495 250"/>
                  </g>
                  <g transform="translate(78 69)">
                    <path d="M0 22 17 10h100l17 12v72l-17 12H17L0 94Z" fill="#943c2e"/>
                    <path d="M0 22 17 10h100l17 12-17 12H17Z" fill="url(#brick-red)"/>
                    <path d="M0 22v72l17 12V34Z" fill="#a83c2e"/>
                    <path d="M17 34h100v60H17Z" fill="url(#brick-red)"/>
                    <g style={{color:"#f08a70"}}><use href="#stud" x="35" y="21"/><use href="#stud" x="70" y="21"/><use href="#stud" x="105" y="21"/></g>
                    <rect x="34" y="51" width="66" height="28" rx="7" fill="#fff2e8" opacity=".95"/>
                    <text x="67" y="69" textAnchor="middle" fill="#793c31" fontSize="12" fontWeight="900">NODE A</text>
                  </g>
                  <g transform="translate(78 215)">
                    <path d="M0 22 17 10h100l17 12v72l-17 12H17L0 94Z" fill="#20566e"/>
                    <path d="M0 22 17 10h100l17 12-17 12H17Z" fill="url(#brick-blue)"/>
                    <path d="M0 22v72l17 12V34Z" fill="#286783"/>
                    <path d="M17 34h100v60H17Z" fill="url(#brick-blue)"/>
                    <g style={{color:"#8bc4dc"}}><use href="#stud" x="35" y="21"/><use href="#stud" x="70" y="21"/><use href="#stud" x="105" y="21"/></g>
                    <rect x="34" y="51" width="66" height="28" rx="7" fill="#edf8fc"/>
                    <text x="67" y="69" textAnchor="middle" fill="#24566b" fontSize="12" fontWeight="900">NODE B</text>
                  </g>
                  <g transform="translate(447 63)">
                    <path d="M0 22 17 10h100l17 12v72l-17 12H17L0 94Z" fill="#a8791d"/>
                    <path d="M0 22 17 10h100l17 12-17 12H17Z" fill="url(#brick-yellow)"/>
                    <path d="M0 22v72l17 12V34Z" fill="#bf8d24"/>
                    <path d="M17 34h100v60H17Z" fill="url(#brick-yellow)"/>
                    <g style={{color:"#ffe18a"}}><use href="#stud" x="35" y="21"/><use href="#stud" x="70" y="21"/><use href="#stud" x="105" y="21"/></g>
                    <rect x="34" y="51" width="66" height="28" rx="7" fill="#fff9df"/>
                    <text x="67" y="69" textAnchor="middle" fill="#76551c" fontSize="12" fontWeight="900">NODE C</text>
                  </g>
                  <g transform="translate(447 215)">
                    <path d="M0 22 17 10h100l17 12v72l-17 12H17L0 94Z" fill="#20566e"/>
                    <path d="M0 22 17 10h100l17 12-17 12H17Z" fill="url(#brick-blue)"/>
                    <path d="M0 22v72l17 12V34Z" fill="#286783"/>
                    <path d="M17 34h100v60H17Z" fill="url(#brick-blue)"/>
                    <g style={{color:"#8bc4dc"}}><use href="#stud" x="35" y="21"/><use href="#stud" x="70" y="21"/><use href="#stud" x="105" y="21"/></g>
                    <rect x="34" y="51" width="66" height="28" rx="7" fill="#edf8fc"/>
                    <text x="67" y="69" textAnchor="middle" fill="#24566b" fontSize="12" fontWeight="900">NODE D</text>
                  </g>
                  <g transform="translate(242 121)">
                    <path d="M0 27 22 10h154l22 17v105l-22 17H22L0 132Z" fill="#1e303c"/>
                    <path d="M0 27 22 10h154l22 17-22 17H22Z" fill="url(#brick-dark)"/>
                    <path d="M0 27v105l22 17V44Z" fill="#263744"/>
                    <path d="M22 44h154v88H22Z" fill="#344b5a"/>
                    <g style={{color:"#8194a0"}}><use href="#stud" x="48" y="26"/><use href="#stud" x="92" y="26"/><use href="#stud" x="136" y="26"/><use href="#stud" x="48" y="63"/><use href="#stud" x="92" y="63"/><use href="#stud" x="136" y="63"/></g>
                    <g fill="#e9f2f4"><rect x="35" y="83" width="13" height="13" rx="3"/><rect x="58" y="83" width="13" height="13" rx="3"/><rect x="81" y="83" width="13" height="13" rx="3"/><rect x="104" y="83" width="13" height="13" rx="3"/><rect x="127" y="83" width="13" height="13" rx="3"/></g>
                    <text x="99" y="121" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="900" letterSpacing="2">SWITCH</text>
                  </g>
                  <g transform="translate(189 142) rotate(22)"><rect width="34" height="19" rx="4" fill="#e46b4f" stroke="#fff" strokeWidth="2"/><circle cx="9" cy="9" r="3" fill="#ffd7ca"/><circle cx="25" cy="9" r="3" fill="#ffd7ca"/></g>
                  <g transform="translate(409 148) rotate(-17)"><rect width="34" height="19" rx="4" fill="#f2c34d" stroke="#fff" strokeWidth="2"/><circle cx="9" cy="9" r="3" fill="#fff1b7"/><circle cx="25" cy="9" r="3" fill="#fff1b7"/></g>
                  <g transform="translate(306 80) rotate(-5)"><rect width="34" height="19" rx="4" fill="#5a9fc1" stroke="#fff" strokeWidth="2"/><circle cx="9" cy="9" r="3" fill="#d8f2ff"/><circle cx="25" cy="9" r="3" fill="#d8f2ff"/></g>
                  <text x="320" y="28" textAnchor="middle" fill="#53636b" fontSize="11" fontWeight="900" letterSpacing="1.4">FOUR LEGO NODES · ONE NETWORK</text>
                  <text x="320" y="342" textAnchor="middle" fill="#53636b" fontSize="10" fontWeight="800" letterSpacing="1">PACKETS TRAVEL ALONG CONNECTING BRICKS</text>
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
