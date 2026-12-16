import { SpeedInsights } from '@vercel/speed-insights/react';
import RolePortfolio from './RolePortfolio';

const BASE = import.meta.env.BASE_URL;
const params = new URLSearchParams(window.location.search);
const showProjects = params.get('view') === 'projects'
  || params.has('role');

function HomePage() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand"><span>Портфолио</span></div>
        <nav className="track-switch" aria-label="Основная навигация">
          <a href={BASE} aria-current="page">Главная</a>
          <a href={`${BASE}?view=projects`}>Проекты</a>
        </nav>
      </header>

      <main className="home-main">
        <section className="home-hero">
          <p className="home-eyebrow">СИСТЕМНЫЙ АНАЛИЗ · ТЕХНИЧЕСКАЯ ДОКУМЕНТАЦИЯ · AI REVIEW</p>
          <h1>Системный анализ, техническая документация и проверка результатов ИИ</h1>
          <p className="home-intro">
            Специализируюсь на анализе программных систем и технической документации. Проверяю результаты работы ИИ по исходному коду, API-контрактам и тестам; фиксирую findings, доказательства и риски.
          </p>
        </section>

        <section className="home-sections" aria-label="Проекты">
          <a className="home-section-card" href={`${BASE}?view=projects`}>
            <span className="home-card-number">01</span>
            <h2>Проекты</h2>
            <p>Проекты по системному анализу, API, архитектуре, технической документации и проверке результатов ИИ.</p>
            <span className="home-card-link">Смотреть проекты ↗</span>
          </a>
        </section>
      </main>

      <footer className="footer">
        <span>Портфолио · ekatmoz88-alt</span>
        <nav className="footer-links" aria-label="Профили">
          <a href="https://github.com/ekatmoz88-alt" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/kate-motsar-b56974267/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </nav>
      </footer>
      <SpeedInsights />
    </div>
  );
}

export default function App() {
  if (showProjects) {
    return <><RolePortfolio /><SpeedInsights /></>;
  }
  return <HomePage />;
}
