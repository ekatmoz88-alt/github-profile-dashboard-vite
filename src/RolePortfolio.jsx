import PortfolioShowcase from './PortfolioShowcase';

const BASE = import.meta.env.BASE_URL;

export default function RolePortfolio() {
  return (
    <div className="role-page">
      <header className="role-header">
        <a className="role-brand" href={BASE}>Портфолио</a>
        <nav className="role-nav" aria-label="Основная навигация">
          <a href={BASE}>Главная</a>
          <a href={`${BASE}?view=projects`} aria-current="page">Проекты</a>
        </nav>
      </header>
      <main className="role-main">
        <section className="role-hero">
          <p className="role-eyebrow">SYSTEMS ANALYSIS · ARCHITECTURE · DATA · INTEGRATIONS</p>
          <h1>Системный аналитик</h1>
          <p className="role-intro">Исследую программные системы: анализирую архитектуру, компоненты, данные, интерфейсы и интеграции.</p>
          <p className="role-focus">Дополнительная компетенция — техническое писательство. ИИ использую как инструмент исследования и проверки; его выводы сверяю с доступными техническими источниками.</p>
        </section>
        <PortfolioShowcase />
      </main>
      <footer className="role-footer"><span>Портфолио · ekatmoz88-alt</span><a href="https://github.com/ekatmoz88-alt" target="_blank" rel="noopener noreferrer">GitHub ↗</a></footer>
    </div>
  );
}
