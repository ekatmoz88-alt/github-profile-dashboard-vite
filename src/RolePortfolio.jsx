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
          <p className="role-eyebrow">AI VALIDATION · OUTPUT QUALITY · TECHNICAL ANALYSIS</p>
          <h1>AI Validation Analyst</h1>
          <p className="role-intro">Анализирую и проверяю результаты, созданные ИИ: программный код, техническую документацию, архитектурные схемы и технические решения.</p>
          <p className="role-focus">ИИ предлагает результат. Я сверяю его с исходным заданием, спецификациями, исходным кодом и тестами. Вывод — только по проверяемым доказательствам.</p>
        </section>
        <PortfolioShowcase />
      </main>
      <footer className="role-footer"><span>Портфолио · ekatmoz88-alt</span><a href="https://github.com/ekatmoz88-alt" target="_blank" rel="noopener noreferrer">GitHub ↗</a></footer>
    </div>
  );
}
