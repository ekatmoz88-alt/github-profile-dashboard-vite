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
          <p className="role-eyebrow">AI SYSTEMS AUDIT · WORKFLOW VALIDATION</p>
          <h1>Аудит ИИ-систем и рабочих процессов AI-агентов</h1>
          <p className="role-intro">Проверка логики работы ИИ, достоверности результатов и соответствия документации фактическому устройству программных систем.</p>
          <p className="role-focus">Главный принцип: результат ИИ считается подтверждённым только тогда, когда его можно проверить по независимым данным, исходному коду или тестам.</p>
        </section>
        <PortfolioShowcase />
      </main>
      <footer className="role-footer"><span>Портфолио · ekatmoz88-alt</span><a href="https://github.com/ekatmoz88-alt" target="_blank" rel="noopener noreferrer">GitHub ↗</a></footer>
    </div>
  );
}
