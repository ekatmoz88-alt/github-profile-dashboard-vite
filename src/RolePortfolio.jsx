import { useEffect, useMemo, useState } from 'react';
import PortfolioShowcase from './PortfolioShowcase';

const BASE = import.meta.env.BASE_URL;
const PROFILE_URL = 'https://github.com/ekatmoz88-alt';

const HERO_COPY = {
  ru: {
    positioning: 'Системный аналитик | Верификация API и ИИ-систем',
    subtitle: 'Исследую API-контракты и проверяю поведение ИИ-систем по исходному коду, тестам и другим доступным доказательствам. Фиксирую подтверждения, ограничения проверки и риски.',
    projects: '9 проектов', focus: 'Верификация ПО и ИИ',
    stack: 'API · SQL · C4 · интеграции', languages: 'Языки',
    note: 'Языки репозиториев GitHub · доля по числу репозиториев, не по строкам кода.',
    empty: 'Статистика появится после загрузки данных GitHub.',
    footer: 'Портфолио: системный анализ и верификация API/ИИ-систем · ekatmoz88-alt',
  },
  en: {
    positioning: 'Systems Analyst | API & AI Systems Verification',
    subtitle: 'I investigate API contracts and verify AI system behavior against source code, tests, and other available evidence. I record findings, verification limits, and risks.',
    projects: '9 projects', focus: 'Software & AI verification',
    stack: 'API · SQL · C4 · integrations', languages: 'Languages',
    note: 'GitHub repository languages · share by repository count, not lines of code.',
    empty: 'Statistics will appear when GitHub data has loaded.',
    footer: 'Portfolio: systems analysis and API/AI systems verification · ekatmoz88-alt',
  },
};

function formatDate(value) {
  if (!value) return '—';
  return new Date(value).toLocaleDateString('ru-RU', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function RolePortfolio() {
  const [language, setLanguage] = useState(() => localStorage.getItem('portfolio-language') || 'ru');
  const [githubData, setGithubData] = useState(null);
  const [dataError, setDataError] = useState(false);
  const hero = HERO_COPY[language];

  const changeLanguage = (nextLanguage) => {
    localStorage.setItem('portfolio-language', nextLanguage);
    setLanguage(nextLanguage);
  };

  useEffect(() => {
    let active = true;
    fetch(`${BASE}data/github.json`)
      .then((response) => {
        if (!response.ok) throw new Error('GitHub data is unavailable');
        return response.json();
      })
      .then((data) => {
        if (active) setGithubData(data);
      })
      .catch(() => {
        if (active) setDataError(true);
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const languages = useMemo(() => {
    if (!githubData?.repositories) return [];
    const counts = githubData.repositories.reduce((result, repository) => {
      if (repository.language && !repository.private) {
        result[repository.language] = (result[repository.language] || 0) + 1;
      }
      return result;
    }, {});
    const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count, percent: Math.round((count / total) * 100) }))
      .sort((a, b) => b.count - a.count);
  }, [githubData]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href={BASE}>PORTFOLIO <span>／ SYSTEMS ANALYSIS</span></a>
        <div className="topbar-right">
          <a className="github-link" href={PROFILE_URL} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </header>

      <main className="dashboard">
        <section className="hero profile-hero">
          <div className="profile-identity">
            <img className="profile-avatar" src="https://avatars.githubusercontent.com/u/334588904?v=4" alt="Kate Motsar" />
            <div className="profile-copy">
              <p className="eyebrow">{hero.positioning}</p>
              <p className="profile-name">Kate Motsar</p>
              <h1>{hero.positioning}</h1>
              <p className="hero-subtitle">{hero.subtitle}</p>
              <div className="profile-metrics">
                <span>{hero.projects}</span>
                <span>{hero.focus}</span>
                <span>{hero.stack}</span>
              </div>
            </div>
          </div>
          <div className="hero-controls">
            <div className="hero-language-switch" role="group" aria-label={language === 'ru' ? 'Язык портфолио' : 'Portfolio language'}>
              <button type="button" className={language === 'ru' ? 'active' : ''} aria-pressed={language === 'ru'} onClick={() => changeLanguage('ru')}>Русский</button>
              <button type="button" className={language === 'en' ? 'active' : ''} aria-pressed={language === 'en'} onClick={() => changeLanguage('en')}>English</button>
            </div>
            <a className="github-link" href={PROFILE_URL} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </section>

        {/* The nine project cards and their methodology come first. */}
        <div className="portfolio-showcase">
          <PortfolioShowcase language={language} />
        </div>

        {/* GitHub repository list and language statistics stay below the portfolio showcase. */}
        <section className="portfolio-data-footer" aria-label="GitHub language statistics">
          <aside className="side-column">
          <section className="panel" aria-labelledby="languages-title">
            <div className="panel-heading">
              <h2 id="languages-title">{hero.languages}</h2>
            </div>
            <p className="panel-note">{hero.note}</p>
            {languages.length ? languages.map((language) => (
              <div className="language-row" key={language.name}>
                <div><span>{language.name}</span><strong>{language.percent}% · {language.count}</strong></div>
                <div className="bar-track"><span style={{ width: `${language.percent}%` }} /></div>
              </div>
            )) : <p className="empty-state">{hero.empty}</p>}
          </section>
          </aside>
        </section>
      </main>

      <footer className="footer">
        <span>{hero.footer}</span>
        <a href="https://www.linkedin.com/in/kate-motsar-b56974267/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </footer>
    </div>
  );
}
