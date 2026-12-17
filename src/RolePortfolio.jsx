import { useEffect, useMemo, useState } from 'react';
import PortfolioShowcase from './PortfolioShowcase';

const BASE = import.meta.env.BASE_URL;
const PROFILE_URL = 'https://github.com/ekatmoz88-alt';

function formatDate(value) {
  if (!value) return '—';
  return new Date(value).toLocaleDateString('ru-RU', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function RolePortfolio() {
  const [language, setLanguage] = useState('ru');
  const [githubData, setGithubData] = useState(null);
  const [dataError, setDataError] = useState(false);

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

  const featuredRepositories = useMemo(() => {
    if (!githubData?.repositories || !githubData?.repositoryData) return [];
    const trackedNames = Object.keys(githubData.repositoryData);
    return trackedNames
      .map((name) => githubData.repositories.find((repository) => repository.name.toLowerCase() === name.toLowerCase()))
      .filter((repository) => repository && !repository.private)
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
      .slice(0, 6);
  }, [githubData]);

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
              <p className="eyebrow">SYSTEMS ANALYSIS · SOFTWARE & AI SYSTEMS VERIFICATION</p>
              <p className="profile-name">Kate Motsar</p>
              <h1>Системный аналитик · Проверка программных систем и ИИ</h1>
              <p className="hero-subtitle">Исследую программные системы и проверяю их поведение по коду, API-контрактам, тестам и другим доступным доказательствам. Проверяю технические утверждения и результаты ИИ, фиксирую подтверждения, ограничения и риски.</p>
              <div className="profile-metrics">
                <span>9 проектов</span>
                <span>Software · AI verification</span>
                <span>API · SQL · C4 · integrations</span>
              </div>
            </div>
          </div>
          <div className="hero-controls">
            <div className="hero-language-switch" role="group" aria-label="Portfolio language">
              <button type="button" className={language === 'ru' ? 'active' : ''} aria-pressed={language === 'ru'} onClick={() => setLanguage('ru')}>Русский</button>
              <button type="button" className={language === 'en' ? 'active' : ''} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>English</button>
            </div>
            <a className="github-link" href={PROFILE_URL} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </section>

        {/* The nine project cards and their methodology come first. */}
        <div className="portfolio-showcase">
          <PortfolioShowcase language={language} />
        </div>

        {/* GitHub repository list and language statistics stay below the portfolio showcase. */}
        <section className="portfolio-data-footer" aria-label="Featured GitHub repositories and languages">
          <section className="featured-projects" aria-labelledby="featured-projects-title">
          <div className="featured-heading-row">
            <h2 className="featured-projects-heading" id="featured-projects-title">Featured Projects</h2>
          </div>
          {featuredRepositories.length ? (
            <div className="featured-project-grid">
              {featuredRepositories.map((repository) => (
                <article className="repo-item" key={repository.id}>
                  <div className="repo-main">
                    <a href={repository.html_url} target="_blank" rel="noopener noreferrer">{repository.name} ↗</a>
                    <p>{repository.description || 'Публичный репозиторий с материалами проекта и техническими артефактами.'}</p>
                    <div className="repo-meta">
                      {repository.language && <span className="language-name">{repository.language}</span>}
                      <span>Обновлён: {formatDate(repository.updated_at)}</span>
                    </div>
                  </div>
                  <span className="visibility">Public</span>
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-state">{dataError ? 'Не удалось загрузить снимок GitHub.' : 'Список проектов загружается из public/data/github.json.'}</p>
          )}
          <div className="data-status">
            {githubData?.generatedAt ? `Снимок GitHub · ${formatDate(githubData.generatedAt)}` : dataError ? 'Данные GitHub недоступны' : 'Загрузка данных GitHub…'}
          </div>
          </section>

          <aside className="side-column">
          <section className="panel" aria-labelledby="languages-title">
            <div className="panel-heading">
              <h2 id="languages-title">Languages</h2>
            </div>
            <p className="panel-note">Языки репозиториев GitHub · доля по числу репозиториев, не по строкам кода.</p>
            {languages.length ? languages.map((language) => (
              <div className="language-row" key={language.name}>
                <div><span>{language.name}</span><strong>{language.percent}% · {language.count}</strong></div>
                <div className="bar-track"><span style={{ width: `${language.percent}%` }} /></div>
              </div>
            )) : <p className="empty-state">Статистика появится после загрузки данных GitHub.</p>}
          </section>
          </aside>
        </section>
      </main>

      <footer className="footer">
        <span>Портфолио: системный анализ и проверка ПО/ИИ · ekatmoz88-alt</span>
        <a href="https://www.linkedin.com/in/kate-motsar-b56974267/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </footer>
    </div>
  );
}
