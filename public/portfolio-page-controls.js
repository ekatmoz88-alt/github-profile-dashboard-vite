(() => {
  const languageKey = 'portfolio-language';
  const themeKey = 'portfolio-theme';
  const page = document.body.dataset.portfolioPage;
  const dictionaries = {
    architecture: {
      ru: {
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
    if (page === 'architecture') {
      document.querySelector('.back').textContent = t.back;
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