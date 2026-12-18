(() => {
  const languageKey = 'portfolio-language';
  const themeKey = 'portfolio-theme';
  const page = document.body.dataset.portfolioPage;
  const dictionaries = {
    architecture: {
      ru: {
        positioning: 'Системный аналитик | Верификация API и ИИ-систем',
        back: '← Назад к портфолио',
        eyebrow: 'Архитектура и системная инженерия',
        title: 'Архитектурные кейсы на основе исходного кода',
        intro: 'Исследования архитектуры программных систем и технических интерфейсов по исходным репозиториям. Каждый кейс содержит ссылки на репозиторий, документацию и доступный статус CI.',
        descriptions: [
          'Надёжная передача данных поверх UDP: формат пакетов, проверка CRC, подтверждения, повторная отправка и управление сессиями.',
          'Модульный слой сервисов C/C++ для мультимедийной платформы, состав проекта CMake и межпроцессное взаимодействие.',
          'Встраиваемый криптографический стек: модули WolfSSL, ход TLS handshake, настраиваемые профили сборки и пользовательские I/O callbacks.',
          'Анализ Valhalla по исходному коду: графовая модель на основе тайлов, модули маршрутизации, REST-интерфейс и контракты Protobuf API.'
        ],
        labels: ['Материалы документации','Архитектура C4','Протокол и диаграммы последовательностей','Архитектура C4','IPC и диаграммы последовательностей','Архитектура C4','Последовательность TLS и I/O callbacks','Архитектура C4','Модель графовых данных','Спецификация API','OpenAPI 3.1'],
        ci: 'GitHub Actions · ветка main',
        footer: 'Значки CI предоставляются GitHub Actions и показывают статус workflow каждого репозитория для ветки main. Ссылки на материалы открывают исходные документы в GitHub.',
        theme: 'Тема', light: 'Светлая', dark: 'Жёлтая тёмная'
      },
      en: {
        positioning: 'Systems Analyst | API & AI Systems Verification',
        back: '← Back to Portfolio Dashboard',
        eyebrow: 'Architecture & Systems Engineering',
        title: 'Source-Based System Architecture Case Studies',
        intro: 'Repository-based studies of software architecture and technical interfaces. Each case links to its source repository, supporting documentation, and available CI status.',
        descriptions: [
          'Reliable transport over UDP: packet framing, CRC checks, acknowledgements, retransmission and session management.',
          'Modular C/C++ service layer for a multimedia platform, CMake project composition and inter-process communication.',
          'Embedded cryptographic stack: WolfSSL modules, TLS handshake flow, configurable build profiles and custom I/O callbacks.',
          'Source-based analysis of Valhalla: tile-based graph model, routing modules, REST interface and Protobuf API contracts.'
        ],
        labels: ['Documentation artifacts','C4 architecture','Protocol & sequence diagrams','C4 architecture','IPC & sequence diagrams','C4 architecture','TLS sequence & I/O callbacks','C4 architecture','Graph data model','API specification','OpenAPI 3.1'],
        ci: 'GitHub Actions · main',
        footer: "CI badges are served by GitHub Actions and reflect each repository's workflow status for the main branch. Artifact links open the corresponding source documents in GitHub.",
        theme: 'Theme', light: 'Light', dark: 'Yellow dark'
      }
    },
    audit: {
      ru: {
        positioning:'Системный аналитик | Верификация API и ИИ-систем',theme:'Тема',light:'Светлая',dark:'Жёлтая тёмная',
        eyebrow:'ПОРТФОЛИО GITHUB · АУДИТ РЕПОЗИТОРИЕВ · 6 ДЕКАБРЯ 2026',
        title:'Аудит консолидации репозиториев',
        intro:'Реестр отражает консолидированную структуру портфолио. Для каждого реального проекта или проектного контура используется один канонический репозиторий. Уникальные материалы перенесены в основной репозиторий; точные копии удалены из прежних репозиториев.',
        headings:['Канонические репозитории проектов','Независимые проекты портфолио — сохранены отдельно','Архив исходных материалов','Статус консолидации'],
        tableHeaders:['Проект','Канонический репозиторий','Область и сохранённые границы','Работа с архивом'],
        tableScope:[
          'Единый связанный контур проекта. PPO Territory, Deshifrator и UMMS сохраняют отдельные системные, прикладные и runtime-границы. «Дискриптор» — историческое название Deshifrator, а не отдельный продукт. В хабе собраны Oracle inventory, анализ API и исходного кода, спецификация рабочей станции, обзор SQLite, материалы SOAP и редактируемые схемы Draw.io.',
          'Независимый проект Oracle Global 11g. Содержит реляционную модель, словарь данных, workflow проектирования измерений, доказательства Cube_1111, каталог метаданных DMRS и отдельную черновую ветку claim-domain. Артефакты REST/SOAP для claim-domain остаются черновиками, а не подтверждёнными развёрнутыми контрактами.',
          'Канонический портфель документации REST/OpenAPI 3.1. MCP connector — связанный интеграционный адаптер, а не второй набор документации.',
          'Каноническая двуязычная документация оборудования для проекта Cobalt / Oracle; не относится к PPO Territory или Global11. Полная версия сохраняет распиновку разъёмов, электрические ограничения и материалы руководства.',
          'Канонический исходный код дашборда, карточки проектов, индекс репозиториев и страница аудита. Материалы SQLite теперь находятся в документационном хабе Deshifrator.'
        ],
        archive:[
          'Прежний ppo-territory-archive отсутствует в текущем списке репозиториев GitHub. Основная документация поддерживается в territory-descriptor-unified; доступность старого URL архива не подтверждена.',
          'Ссылка на legacy-архив сохранена на GitHub для исторических URL; архив исключён из актуального портфолио.',
          'Ссылка на прежнюю документацию сохранена на GitHub; отдельный MCP-адаптер остаётся самостоятельным интеграционным компонентом.',
          'Старая редактируемая копия сохранена на GitHub для исторических URL; она исключена из актуального портфолио.',
          'Ссылка на прежний дашборд сохранена на GitHub для исторических URL; материалы SQLite перенесены в документационный хаб Deshifrator.'
        ],
        cards:[
          'Независимые примеры API-контрактов и кейсы корпоративной архитектуры; не являются развёрнутым Orders API.',
          'Отдельный Docs-as-Code CI workflow для проверки OpenAPI, Markdown и ссылок.',
          'Анонимизированная операционная документация для консоли крипто-onramp оператора.',
          'Документация компонентов C++ на основе исходного кода.',
          'Исследование архитектуры CCSDS SOIS; отдельный демонстрационный кейс.',
          'Санитизированная архитектурная документация реального проекта.',
          'Спецификация технического мониторинга и XML/WSDL-интерфейс; граница MCP-адаптера сохранена.',
          'Документация топологии сети, передачи пакетов и расписания временных слотов на основе доказательств.',
          'Прототип оркестрации нескольких агентов с пятью специализированными агентами, детерминированным демо, локальным Ollama, удалёнными LLM и набором оценочных тестов. Публичный сайт документации пока не указан.',
          'Отдельный проект инструмента архитектурного моделирования.',
          'Независимый проект AutoLISP и экспорта координат.'
        ],
        archiveTitle:'Исходный архив',
        archiveText:['Исходные документы сохранены в приватном архиве для внутреннего использования. Архив не входит в публичное портфолио; публичные материалы размещены в соответствующих канонических репозиториях.','Дубликаты удалялись с сохранением оригинальных исходных артефактов. Публичная документация и ссылки на проекты ведут только в канонические репозитории.'],
        status:[
          'Уникальное содержимое перенесено: инвентаризация таблиц Oracle и заметки по API/исходному коду; факты архива PPO Territory; спецификация Deshifrator, обзор приложения, наблюдения по скриншотам и анализ SQLite; английский обзор UMMS и руководство по печати; каталог DMRS Global11, SQL-извлечения и черновики claim-domain.',
          'Канонические ссылки обновлены в дашборде и индексах проектов.',
          'Содержимое дубликатов удалено из прежних репозиториев; README-файлы оставлены как указатели для исторических URL.',
          'Точные копии файлов удалены из technical-docs-library.'
        ],
        statusNote:'Старые репозитории сохранены как redirect-указатели для исторических ссылок. Удаление самих репозиториев — отдельное действие в аккаунте GitHub; дублирующее содержимое удалено из их основных веток.'
      },
      en: {
        positioning:'Systems Analyst | API & AI Systems Verification',theme:'Theme',light:'Light',dark:'Yellow dark',
        eyebrow:'GITHUB PORTFOLIO · REPOSITORY AUDIT · 06 DEC 2026',
        title:'Repository consolidation audit',
        intro:'This registry reflects the consolidated portfolio structure. The rule is one canonical repository per real project or project contour. Unique material has been merged into the canonical repository; exact copies have been removed from the former repositories.',
        headings:['Canonical project repositories','Independent portfolio projects — retained separately','Source archive','Consolidation status'],
        tableHeaders:['Project','Canonical repository','Scope and preserved boundaries','Archive handling'],
        tableScope:[
          'One connected project contour. PPO Territory, Deshifrator and UMMS retain distinct system, application and runtime boundaries. “Дискриптор” is a historical label for Deshifrator, not another product. The hub contains Oracle inventory, API/source analysis, workstation specification, SQLite review, SOAP materials and editable Draw.io diagrams.',
          'Independent Oracle Global 11g project. Contains relational model, data dictionary, dimensional-design workflow, Cube_1111 evidence, DMRS metadata catalogue and a separate claim-domain draft track. Claim-domain REST/SOAP artifacts remain drafts, not verified deployed contracts.',
          'Canonical REST/OpenAPI 3.1 documentation portfolio. The MCP connector is a related integration adapter, not a second documentation set.',
          'Canonical bilingual hardware documentation for the Cobalt / Oracle freelance project track, not PPO Territory or Global11. The fuller version retains connector pinouts, electrical restrictions and operating-manual evidence.',
          'Canonical dashboard source, curated project cards, repository index and audit page. SQLite review content now lives in the Deshifrator documentation hub.'
        ],
        archive:[
          'The former ppo-territory-archive is not present in the current GitHub repository list. The canonical project documentation is maintained in territory-descriptor-unified; availability of the former archive URL is unconfirmed.',
          'Legacy archive pointer retained on GitHub for historical URLs; excluded from the live portfolio.',
          'Legacy documentation pointer retained on GitHub; the separate MCP adapter remains a distinct integration component.',
          'Legacy editable copy retained on GitHub for historical URLs; excluded from the live portfolio.',
          'Legacy dashboard pointer retained on GitHub for historical URLs; excluded from the live portfolio.'
        ],
        cards:[
          'Independent sample API contract and enterprise architecture case studies; not the deployed Orders API.',
          'Separate Docs-as-Code CI workflow for OpenAPI, Markdown and link validation.',
          'Anonymized operational documentation for a crypto-onramp operator console.',
          'Source-based C++ component documentation.',
          'CCSDS SOIS architecture study; separate demonstration case.',
          'Sanitized architecture documentation for a real project.',
          'Technical monitoring specification and XML/WSDL interface; MCP adapter boundary preserved.',
          'Evidence-based network topology, packet transfer and time-slot scheduling documentation.',
          'Multi-agent orchestration prototype with five specialist agents, deterministic demo, local Ollama and remote LLM modes, and an evaluation suite. No public documentation site is currently listed.',
          'Separate architecture tooling project.',
          'Independent AutoLISP/coordinate-export project.'
        ],
        archiveTitle:'Source archive',
        archiveText:['Original source documents are retained in a private archive for internal reference. The archive is not part of the public portfolio; public project materials are maintained in their respective canonical repositories.','Duplicate cleanup was performed while preserving original source artifacts. Public-facing documentation and project references point to canonical repositories only.'],
        status:[
          'Unique content merged: Oracle table inventory and source-code/API notes; PPO Territory archive facts; Deshifrator project specification, application review, screenshot observations and SQLite review; UMMS English overview and printing guide; Global11 DMRS catalogue, extraction SQL and claim-domain drafts.',
          'Canonical links updated in the dashboard and project indexes.',
          'Duplicate file contents removed from former repositories; their README files remain as pointers for historical URLs.',
          'Exact duplicate files removed from technical-docs-library.'
        ],
        statusNote:'The former repository shells are retained as redirect pointers for historical links. Repository-level deletion is a separate GitHub account action; the duplicate content has been removed from their default branches.'
      }
    }
  };
  const controls = document.querySelector('.portfolio-page-controls');
  if (!controls) return;
  const langButtons = controls.querySelectorAll('[data-language]');
  const themeButton = controls.querySelector('[data-theme-toggle]');
  function applyLanguage(language) {
    const t = dictionaries[page] && dictionaries[page][language];
    if (!t) return;
    document.documentElement.lang = language;
    if (page === 'audit') {
      document.querySelector('.intro .muted').textContent = t.eyebrow;
      const positioning = document.querySelector('[data-positioning]');
      if (positioning) positioning.textContent = t.positioning;
      document.querySelector('h1').textContent = t.title;
      document.querySelector('.intro p:not(.muted):not([data-positioning])').textContent = t.intro;
      document.querySelectorAll('h2').forEach((el,i) => { if (t.headings[i]) el.textContent = t.headings[i]; });
      document.querySelectorAll('thead th').forEach((el,i) => { if (t.tableHeaders[i]) el.textContent = t.tableHeaders[i]; });
      document.querySelectorAll('tbody tr').forEach((row,i) => {
        if (t.tableScope[i]) row.cells[2].textContent = t.tableScope[i];
        if (t.archive[i]) row.cells[3].textContent = t.archive[i];
      });
      document.querySelectorAll('.card p:first-of-type').forEach((el,i) => { if (t.cards[i]) el.textContent = t.cards[i]; });
      const panels = document.querySelectorAll('.panel');
      if (panels[0]) {
        panels[0].querySelectorAll('p').forEach((el,i) => { if (t.archiveText[i]) el.textContent = t.archiveText[i]; });
      }
      if (panels[1]) {
        panels[1].querySelectorAll('li').forEach((el,i) => { if (t.status[i]) el.textContent = t.status[i]; });
        const note = panels[1].querySelector('.muted');
        if (note) note.textContent = t.statusNote;
      }
    }
    if (page === 'architecture') {
      document.querySelector('.back').textContent = t.back;
      const positioning = document.querySelector('[data-positioning]');
      if (positioning) positioning.textContent = t.positioning;
      document.querySelector('.eyebrow').textContent = t.eyebrow;
      document.querySelector('h1').textContent = t.title;
      document.querySelector('.intro').textContent = t.intro;
      document.querySelectorAll('.description').forEach((el, i) => { if (t.descriptions[i]) el.textContent = t.descriptions[i]; });
      document.querySelectorAll('.artifacts-label').forEach(el => { el.textContent = t.labels[0]; });
      document.querySelectorAll('.artifacts a').forEach((el, i) => { if (t.labels[i + 1]) el.textContent = t.labels[i + 1]; });
      document.querySelectorAll('.ci-label').forEach(el => { el.textContent = t.ci; });
      document.querySelector('main footer').textContent = t.footer;
    }
    langButtons.forEach(button => button.classList.toggle('active', button.dataset.language === language));
    try { localStorage.setItem(languageKey, language); } catch {}
    applyTheme(document.documentElement.dataset.theme || 'light');
  }
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const language = document.documentElement.lang || 'ru';
    const t = dictionaries[page] && dictionaries[page][language];
    if (themeButton && t) themeButton.textContent = t.theme + ': ' + (theme === 'dark' ? t.dark : t.light);
    try { localStorage.setItem(themeKey, theme); } catch {}
  }
  langButtons.forEach(button => button.addEventListener('click', () => applyLanguage(button.dataset.language)));
  if (themeButton) themeButton.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
  let language = 'ru', theme = 'light';
  try {
    language = localStorage.getItem(languageKey) === 'en' ? 'en' : 'ru';
    theme = localStorage.getItem(themeKey) === 'dark' ? 'dark' : 'light';
  } catch {}
  applyLanguage(language);
  applyTheme(theme);
})();