import { useEffect, useMemo, useState } from 'react';
import { artifactFilters, projects } from './data/projects';

const COPY = {
  ru: {
    title: 'Техническая документация · Системный анализ · AI QA',
    intro: 'Проектирую и проверяю API-контракты, техническую документацию и архитектурные модели. Анализирую существующие системы, описываю данные и интеграции, проверяю согласованность спецификаций с реализацией и качество ответов ИИ.',
    section: 'Проекты и инженерные артефакты',
  },
  en: {
    title: 'Technical Documentation · Systems Analysis · AI QA',
    intro: 'I design and validate API contracts, technical documentation and architecture models. I analyze existing systems, describe data and integrations, and verify consistency between specifications, implementation and AI-generated answers.',
    section: 'Projects and engineering artifacts',
  },
};

function readLanguage() {
  return new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'ru';
}
function updateLocation(language) {
  const params = new URLSearchParams(window.location.search);
  params.delete('role');
  params.set('lang', language);
  window.history.pushState({ language }, '', `${window.location.pathname}?${params.toString()}${window.location.hash}`);
}
function ProjectCard({ project, language, onDetails }) {
  return <article className="project-card">
    <button className="card-open" type="button" onClick={() => onDetails(project)}>
      <span className="card-title">{project.title[language]}</span>
      <span className="card-problem">{project.problem[language]}</span>
    </button>
    <div className="tag-list">{project.stack.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
    <div className="card-actions">
      <button className="button button-secondary" type="button" onClick={() => onDetails(project)}>{language === 'ru' ? 'Детали и артефакты' : 'Details & artifacts'}</button>
      <a className="button button-quiet" href={project.repoUrl} target="_blank" rel="noreferrer">GitHub repository ↗</a>
    </div>
  </article>;
}
function ProjectDialog({ project, language, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);
  if (!project) return null;
  return <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
      <div className="dialog-heading">
        <div><p className="eyebrow">{language === 'ru' ? 'ПРОЕКТНЫЕ АРТЕФАКТЫ' : 'PROJECT ARTIFACTS'}</p><h2 id="dialog-title">{project.title[language]}</h2></div>
        <button className="close-button" type="button" onClick={onClose} aria-label={language === 'ru' ? 'Закрыть' : 'Close'}>×</button>
      </div>
      <p className="dialog-problem">{project.problem[language]}</p>
      <p className="dialog-solution">{project.solution[language]}</p>
      <h3>{language === 'ru' ? 'Схемы, контракты и проверки' : 'Diagrams, contracts & checks'}</h3>
      <ul className="artifact-list">{project.artifacts.map((item) => <li key={item.url}><span className="artifact-type">{item.type}</span><a href={item.url} target="_blank" rel="noreferrer">{item.label} ↗</a></li>)}</ul>
      <div className="tag-list dialog-tags">{project.stack.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
      <div className="dialog-actions">
        <a className="button button-primary" href={project.repoUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
        {project.demoUrl && <a className="button button-secondary" href={project.demoUrl} target="_blank" rel="noreferrer">{language === 'ru' ? 'Демо / документация' : 'Demo / documentation'} ↗</a>}
      </div>
    </section>
  </div>;
}
export default function App() {
  const [language, setLanguage] = useState(readLanguage);
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const copy = COPY[language];

  useEffect(() => {
    const onPopState = () => setLanguage(readLanguage());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const visibleProjects = useMemo(() => projects.filter((project) =>
    filter === 'all' || project.category.includes(filter)
  ), [filter]);

  function selectLanguage(nextLanguage) {
    setLanguage(nextLanguage);
    updateLocation(nextLanguage);
  }
  function resetHome(event) {
    event.preventDefault();
    setLanguage('ru');
    updateLocation('ru');
    setFilter('all');
    setSelectedProject(null);
  }

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="?lang=ru" onClick={resetHome}>KM <span>Engineering Portfolio</span></a>
      <div className="language-switch" aria-label="Language">
        {['ru', 'en'].map((item) => <button key={item} type="button" className={language === item ? 'active' : ''} aria-pressed={language === item} onClick={() => selectLanguage(item)}>{item.toUpperCase()}</button>)}
      </div>
    </header>
    <main className="page-main">
      <section className="hero">
        <p className="eyebrow">ENGINEERING PORTFOLIO · EVIDENCE-BASED WORK</p>
        <h1>{copy.title}</h1>
        <p className="hero-intro">{copy.intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="https://github.com/ekatmoz88-alt" target="_blank" rel="noreferrer">GitHub Profile ↗</a>
        </div>
      </section>
      <section className="projects-section">
        <div className="section-heading"><div><p className="eyebrow">{language === 'ru' ? 'ПОДТВЕРЖДЁННЫЕ ПРОЕКТЫ' : 'VERIFIABLE PROJECTS'}</p><h2>{copy.section}</h2></div><span>{visibleProjects.length}</span></div>
        <div className="filter-row" aria-label="Artifact filters">
          {artifactFilters.map((item) => <button key={item.id} type="button" className={filter === item.id ? 'selected' : ''} aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item[language]}</button>)}
        </div>
        <div className="project-grid">{visibleProjects.map((project) => <ProjectCard key={project.id} project={project} language={language} onDetails={setSelectedProject} />)}</div>
      </section>
    </main>
    <footer className="page-footer"><span>ekatmoz88-alt · Engineering portfolio</span><a href="https://github.com/ekatmoz88-alt" target="_blank" rel="noreferrer">GitHub ↗</a></footer>
    <ProjectDialog project={selectedProject} language={language} onClose={() => setSelectedProject(null)} />
  </div>;
}
