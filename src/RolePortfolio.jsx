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
          <p className="role-eyebrow">SYSTEMS ANALYSIS · TECHNICAL DOCUMENTATION · AI OUTPUT REVIEW</p>
          <h1>Системный аналитик · Технический писатель · Аудит ПО и проверка ИИ</h1>
          <p className="role-intro">Специализируюсь на анализе программных систем, технической документации и проверке результатов работы ИИ.</p>
          <p className="role-focus">Работаю с исходным кодом, API-контрактами (OpenAPI) и тестами: превращаю размытые требования в структурированные спецификации, а ИИ-выводы — в документированные findings с подтверждениями и оценкой рисков.</p>
        </section>
        <PortfolioShowcase />
      </main>
      <footer className="role-footer"><span>Портфолио · ekatmoz88-alt</span><a href="https://github.com/ekatmoz88-alt" target="_blank" rel="noopener noreferrer">GitHub ↗</a></footer>
    </div>
  );
}
