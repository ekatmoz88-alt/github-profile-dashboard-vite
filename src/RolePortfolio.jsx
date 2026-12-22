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
          <button type="button" className="theme-toggle" onClick={() => setCubeMode(!cubeMode)}>{cubeMode ? (language === "ru" ? "Сетка проектов" : "Grid view") : (language === "ru" ? "3D-куб" : "3D Cube")}</button>
          <button type="button" className="theme-toggle" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>{copy.theme}: {theme === "light" ? copy.light : copy.dark}</button>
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
              <strong>AI Systems Verification</strong>
            </div>
            <div className="profile-metrics">
              <span>{copy.projects}</span>
              <span>{copy.focus}</span>
              <span>{copy.stack}</span>
            </div>
          </div>

          <div className="bauhaus-hero-art" role="img" aria-label="A black geometric figure climbing yellow steps from Technical Writing through Systems Analysis to AI Systems Verification">
            <svg className="bauhaus-staircase" viewBox="0 0 640 390" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="520" cy="72" r="48" fill="#F4C900" />
              <path d="M22 350H620" stroke="#171717" strokeWidth="3" />
              <path d="M36 318H222V250H402V174H604V350H36Z" fill="#F4C900" />
              <path d="M222 250V350M402 174V350" stroke="#171717" strokeWidth="2" />
              <path d="M54 318H222M222 250H402M402 174H604" stroke="#171717" strokeWidth="2" />
              <g fill="#171717" fontFamily="Arial, sans-serif" fontWeight="700">
                <text x="54" y="338" fontSize="13">TECHNICAL</text>
                <text x="54" y="354" fontSize="13">WRITING</text>
                <text x="244" y="282" fontSize="16">SYSTEMS</text>
                <text x="244" y="302" fontSize="16">ANALYSIS</text>
                <text x="424" y="211" fontSize="15">AI SYSTEMS</text>
                <text x="424" y="231" fontSize="15">VERIFICATION</text>
              </g>
              <path d="M104 264C151 176 221 132 318 118" fill="none" stroke="#171717" strokeWidth="2.5" strokeDasharray="8 9" />
              <g className="bauhaus-walker" fill="#171717" stroke="#171717" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="310" cy="91" r="17" stroke="none" />
                <path d="M299 116L280 166L303 179L326 143L350 161L371 151" fill="none" strokeWidth="17" />
                <path d="M291 164L270 218L291 225L316 181" fill="none" strokeWidth="19" />
                <path d="M315 177L350 206L376 205" fill="none" strokeWidth="17" />
                <path d="M270 218L248 253L232 253" fill="none" strokeWidth="16" />
                <path d="M350 206L365 242L389 242" fill="none" strokeWidth="16" />
              </g>
              <path d="M28 34V104M28 104H98" fill="none" stroke="#171717" strokeWidth="2" opacity=".25" />
              <path d="M575 282V350M575 282H620" fill="none" stroke="#171717" strokeWidth="2" opacity=".25" />
            </svg>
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
