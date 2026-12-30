import { useEffect, useMemo, useState } from 'react';
import PortfolioShowcase from './PortfolioShowcase';
import BauhausCube from './BauhausCube';
import { applyTheme, getStoredLanguage, getStoredTheme, saveLanguage } from './shared/preferences';

const PAGE_COPY = {
  ru: { eyebrow: 'СИСТЕМНЫЙ АНАЛИЗ · API · ВЕРИФИКАЦИЯ ИИ', title: 'Системный аналитик | Верификация API и ИИ-систем', subtitle: 'Анализирую API-контракты и архитектуру, проверяю поведение программных и ИИ-систем по коду, тестам и доступным доказательствам. Фиксирую подтверждения, ограничения и риски.', projects: '9 проектов', focus: 'Software · AI verification', stack: 'API · SQL · C4 · integrations', languages: 'Языки', languageNote: 'Языки репозиториев GitHub · доля по числу репозиториев, не по строкам кода.', loading: 'Статистика появится после загрузки данных GitHub.', footer: 'Портфолио: системный анализ и проверка ПО/ИИ · ekatmoz88-alt', theme: 'Тема', light: 'Светлая', dark: 'Жёлтая тёмная' },
  en: { eyebrow: 'SYSTEMS ANALYSIS · API · AI VERIFICATION', title: 'Systems Analyst | API & AI Systems Verification', subtitle: 'I analyze API contracts and architecture, and verify software and AI systems against source code, tests, and available evidence. I document findings, limitations, and risks.', projects: '9 projects', focus: 'Software · AI verification', stack: 'API · SQL · C4 · integrations', languages: 'Languages', languageNote: 'Languages used in public GitHub repositories · share by repository count, not lines of code.', loading: 'Statistics will appear after GitHub data loads.', footer: 'Portfolio: systems analysis and software/AI verification · ekatmoz88-alt', theme: 'Theme', light: 'Light', dark: 'Yellow dark' }
};

const BASE = import.meta.env.BASE_URL;
const PROFILE_URL = 'https://github.com/ekatmoz88-alt';

function formatDate(value) {
  if (!value) return '—';
  return new Date(value).toLocaleDateString('ru-RU', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function RolePortfolio() {
  const [language, setLanguage] = useState(() => getStoredLanguage());
  const [theme, setTheme] = useState(() => getStoredTheme());
  const [cubeMode, setCubeMode] = useState(false);
  const copy = PAGE_COPY[language];
  const [githubData, setGithubData] = useState(null);

  useEffect(() => { applyTheme(theme); }, [theme]);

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
        // Keep the empty-state fallback when GitHub data is unavailable.
      });
    return () => { active = false; };
  }, []);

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
          <button type="button" className="theme-toggle" aria-pressed={theme === "dark"} onClick={() => setTheme((current) => current === "light" ? "dark" : "light")}>{copy.theme}: {theme === "light" ? copy.light : copy.dark}</button>
          <a className="github-link" href={PROFILE_URL} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </header>

      <main className="dashboard">
        <section className="hero profile-hero bauhaus-hero">
          <div className="bauhaus-hero-copy">
            <div className="bauhaus-identity">
              <img className="profile-avatar" src="https://avatars.githubusercontent.com/u/334588904?v=4" alt="Kate Motsar" />
              <div>
                <p className="eyebrow">{copy.eyebrow}</p>
                <p className="profile-name">Kate Motsar</p>
              </div>
            </div>
            <h1 className="bauhaus-title">SYSTEMS ANALYST</h1>
            <p className="bauhaus-subtitle">{copy.subtitle}</p>
            <div className="bauhaus-career-path" aria-label="Technical Writing to Systems Analysis to AI Systems Verification">
              <span>Technical Writing</span>
              <span className="bauhaus-path-arrow" aria-hidden="true">→</span>
              <span>Systems Analysis</span>
              <span className="bauhaus-path-arrow" aria-hidden="true">→</span>
              <span>AI Systems Verification</span>
            </div>
            <div className="profile-metrics">
              <span>{copy.projects}</span>
              <span>{copy.focus}</span>
              <span>{copy.stack}</span>
            </div>
          </div>

          <div className="bauhaus-hero-art">
            <div className="hero-cube-card">
              <svg className="hero-cube" viewBox="0 0 240 220" role="img" aria-labelledby="hero-cube-title">
                <title id="hero-cube-title">{language === 'ru' ? 'Куб проектов в стиле Баухаус' : 'Bauhaus project cube'}</title>
                <path d="M120 18 211 68 120 119 29 68Z" fill="#eaf5fa" stroke="#718d9b" strokeWidth="2"/>
                <path d="M29 68 120 119V205L29 153Z" fill="#c6e4f0" stroke="#718d9b" strokeWidth="2"/>
                <path d="M211 68 120 119V205L211 153Z" fill="#dceef5" stroke="#718d9b" strokeWidth="2"/>
                <path d="m120 18 0 101M29 68l91 51 91-51" fill="none" stroke="#718d9b" strokeWidth="1.5" opacity=".8"/>
                <path d="m67 47 53 29 53-29" fill="none" stroke="#e28a72" strokeWidth="8" strokeLinecap="round"/>
                <path d="M55 111 101 137v38l-46-26Z" fill="#f2c56b" opacity=".95"/>
                <path d="M139 137 185 111v38l-46 26Z" fill="#7fb5c9" opacity=".95"/>
                <circle cx="120" cy="68" r="13" fill="#e28a72" stroke="#fff" strokeWidth="3"/>
                <path d="m120 119 0 86" stroke="#718d9b" strokeWidth="1.5" opacity=".6"/>
              </svg>
              <p>{language === 'ru' ? '12 проектов · одна карта' : '12 projects · one map'}</p>
              <button type="button" className="cube-launch" aria-pressed={cubeMode} onClick={() => setCubeMode((current) => !current)}>
                {cubeMode ? (language === 'ru' ? 'Вернуться к карточкам' : 'Back to project cards') : (language === 'ru' ? 'Исследовать 3D-куб ↗' : 'Explore the 3D cube ↗')}
              </button>
            </div>
          </div>

          <div className="hero-controls bauhaus-hero-controls">
            <div className="hero-language-switch" role="group" aria-label="Portfolio language">
              <button type="button" className={language === 'ru' ? 'active' : ''} aria-pressed={language === 'ru'} onClick={() => setLanguage(saveLanguage('ru'))}>Русский</button>
              <button type="button" className={language === 'en' ? 'active' : ''} aria-pressed={language === 'en'} onClick={() => setLanguage(saveLanguage('en'))}>English</button>
            </div>
            <a className="github-link" href={PROFILE_URL} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </section>

        {/* The nine project cards and their methodology come first. */}
        <div className="portfolio-showcase">
          {cubeMode
            ? <BauhausCube language={language} />
            : <PortfolioShowcase language={language} />}
        </div>

        {/* GitHub repository list and language statistics stay below the portfolio showcase. */}
        <section className="portfolio-data-footer" aria-label="GitHub language statistics">
          <aside className="side-column">
          <section className="panel" aria-labelledby="languages-title">
            <div className="panel-heading">
              <h2 id="languages-title">{copy.languages}</h2>
            </div>
            <p className="panel-note">{copy.languageNote}</p>
            {languages.length ? languages.map((language) => (
              <div className="language-row" key={language.name}>
                <div><span>{language.name}</span><strong>{language.percent}% · {language.count}</strong></div>
                <div className="bar-track"><span style={{ width: `${language.percent}%` }} /></div>
              </div>
            )) : <p className="empty-state">{copy.loading}</p>}
          </section>
          </aside>
        </section>
      </main>

      <footer className="footer">
        <span>{copy.footer}</span>
        <a href="https://www.linkedin.com/in/kate-motsar-b56974267/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </footer>
    </div>
  );
}
