import { SpeedInsights } from '@vercel/speed-insights/react';
import RolePortfolio from './RolePortfolio';

const BASE = import.meta.env.BASE_URL;
const selectedRole = new URLSearchParams(window.location.search).get('role');

function HomePage() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand"><span>Портфолио</span></div>
        <nav className="track-switch" aria-label="Основные разделы">
          <a href={BASE} aria-current="page">Главная страница</a>
          <a href={`${BASE}?role=ai-qa`}>Работа с ИИ</a>
          <a href={`${BASE}?role=tw-sa`}>Техническая документация</a>
        </nav>
      </header>

      <main className="home-main">
        <section className="home-hero">
          <p className="home-eyebrow">ПОРТФОЛИО · АНАЛИЗ · ПРОВЕРКА</p>
          <h1>Исследование программных систем и проверка результатов работы ИИ</h1>
          <p className="home-intro">
            Анализирую устройство программных систем, проверяю техническую документацию
            и результаты работы ИИ по исходному коду, контрактам и доступным тестам.
          </p>
        </section>

        <section className="home-sections" aria-label="Разделы портфолио">
          <a className="home-section-card" href={`${BASE}?role=tw-sa`}>
            <span className="home-card-number">01</span>
            <h2>Техническая документация</h2>
            <p>API, системный анализ, архитектура, структуры данных и проверка документации по источникам.</p>
            <span className="home-card-link">Открыть раздел ↗</span>
          </a>
          <a className="home-section-card" href={`${BASE}?role=ai-qa`}>
            <span className="home-card-number">02</span>
            <h2>Работа с ИИ</h2>
            <p>Исследование AI-workflow, проверка утверждений, артефактов и результатов работы агентов.</p>
            <span className="home-card-link">Открыть раздел ↗</span>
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
  if (selectedRole === 'ai-qa' || selectedRole === 'tw-sa') {
    return <><RolePortfolio role={selectedRole} /><SpeedInsights /></>;
  }
  return <HomePage />;
}
