import PortfolioShowcase from './PortfolioShowcase';

const BASE = import.meta.env.BASE_URL;

export default function RolePortfolio() {
  return (
    <div className="role-page">
      <header className="role-header">
        <a className="role-brand" href={BASE}>PORTFOLIO <span>／ SYSTEMS ANALYSIS</span></a>
        <a className="role-header-link" href="https://github.com/ekatmoz88-alt" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </header>
      <main className="role-main">
        <section className="role-hero">
          <p className="role-eyebrow">SYSTEMS ANALYSIS · ARCHITECTURE · DATA · INTEGRATIONS</p>
          <h1>Системный аналитик</h1>
          <p className="role-intro">Провожу техническое исследование и аудит программных систем: анализирую архитектуру, компоненты, данные, интерфейсы и интеграции.</p>
          <p className="role-focus">Дополнительная компетенция — техническое писательство. Искусственный интеллект использую как инструмент исследования и проверки технических выводов.</p>
        </section>
        <PortfolioShowcase />
      </main>
      <footer className="role-footer">
        <span>Портфолио · ekatmoz88-alt</span>
        <a href="https://www.linkedin.com/in/kate-motsar-b56974267/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </footer>
    </div>
  );
}
