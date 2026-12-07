import { useEffect, useMemo, useState } from 'react';
import { artifactFilters, projects } from './data/projects';

const COPY = {
  'ai-qa': {
    ru: { label: 'AI QA / Архитектор ИИ', title: 'Архитектор планов ИИ / AI QA Engineer', intro: 'Проектирование машиночитаемых спецификаций, контекстных границ As-Built и As-Specified, детерминированных Quality Gates и проверок безопасности LLM и AI-агентов.', section: 'Инженерные кейсы', resume: 'Резюме AI QA на hh.ru' },
    en: { label: 'AI QA / AI Architect', title: 'AI QA Engineer / AI Plan Architect', intro: 'Machine-readable specifications, As-Built vs As-Specified context boundaries, deterministic Quality Gates, and safety checks for LLMs and AI agents.', section: 'Engineering cases', resume: 'AI QA resume on hh.ru' },
  },
  'tw-sa': {
    ru: { label: 'Техпис / Системный аналитик', title: 'Технический писатель / Системный аналитик', intro: 'REST/SOAP API, реверс-инжиниринг по исходному коду, моделирование баз данных, Docs-as-Code и технические спецификации по ГОСТ 19 / ГОСТ 34.', section: 'Проекты и артефакты', resume: 'Резюме технического писателя на hh.ru' },
    en: { label: 'Technical Writer / Systems Analyst', title: 'Technical Writer / Systems Analyst', intro: 'REST/SOAP APIs, source-based reverse engineering, database modeling, Docs-as-Code, and technical specifications aligned with GOST 19 / GOST 34.', section: 'Projects and artifacts', resume: 'Technical Writer resume on hh.ru' },
  },
};
const RESUME_URLS = {
  'ai-qa': '',
  'tw-sa': 'https://hh.ru/resume/b404087cff0bb47eaa0039ed1f4e4b7a437337',
};

function readLocation() {
  const params = new URLSearchParams(window.location.search);
  return { role: params.get('role') === 'ai-qa' ? 'ai-qa' : 'tw-sa', language: params.get('lang') === 'en' ? 'en' : 'ru' };
}
function updateLocation(role, language) {
  const params = new URLSearchParams(window.location.search);
  params.set('role', role);
  params.set('lang', language);
  window.history.pushState({ role, language }, '', `${window.location.pathname}?${params.toString()}${window.location.hash}`);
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
      <a className="button button-quiet" href={project.repoUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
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
  const initial = readLocation();
  const [role, setRole] = useState(initial.role);
  const [language, setLanguage] = useState(initial.language);
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const copy = COPY[role][language];

  useEffect(() => {
    const onPopState = () => { const next = readLocation(); setRole(next.role); setLanguage(next.language); };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const visibleProjects = useMemo(() => projects.filter((project) =>
    project.roles.includes(role) && (filter === 'all' || project.category.includes(filter))
  ), [role, filter]);

  function selectRole(nextRole) {
    setRole(nextRole); updateLocation(nextRole, language); setFilter('all'); setSelectedProject(null);
  }
  function selectLanguage(nextLanguage) {
    setLanguage(nextLanguage); updateLocation(role, nextLanguage);
  }
  function resetHome(event) {
    event.preventDefault(); setRole('tw-sa'); setLanguage('ru'); updateLocation('tw-sa', 'ru'); setFilter('all'); setSelectedProject(null);
  }

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="?role=tw-sa&lang=ru" onClick={resetHome}>KM <span>Engineering Portfolio</span></a>
      <nav className="track-switch" aria-label="Portfolio track">
        {['ai-qa', 'tw-sa'].map((item) => <button key={item} type="button" className={role === item ? 'active' : ''} aria-pressed={role === item} onClick={() => selectRole(item)}>{COPY[item][language].label}</button>)}
      </nav>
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
          {RESUME_URLS[role] ? <a className="button button-primary" href={RESUME_URLS[role]} target="_blank" rel="noreferrer">{copy.resume} ↗</a> : <span className="resume-pending">{language === 'ru' ? 'Ссылка на это резюме будет добавлена' : 'Resume link will be added'}</span>}
          <a className="button button-secondary" href="https://github.com/ekatmoz88-alt" target="_blank" rel="noreferrer">GitHub Profile ↗</a>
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
