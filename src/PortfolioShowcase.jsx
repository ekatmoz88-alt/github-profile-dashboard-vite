import { useMemo, useState } from 'react';
import './PortfolioShowcase.css';
import PROJECTS from './data/portfolioProjects.js';
import SoapIntegrationCard from './SoapIntegrationCard.jsx';

const BASE = import.meta.env.BASE_URL;

const COPY = {
  ru: {
    eyebrow: 'СИСТЕМНЫЙ АНАЛИЗ · АРХИТЕКТУРА · ДАННЫЕ · ИНТЕГРАЦИИ',
    title: 'Реализованные проекты и исследования',
    intro: 'Девять проектов по системному анализу, архитектуре, данным, API и интеграциям.',
    section: '9 проектов — системный анализ, архитектура и интеграции',

    note: 'Девять проектов показывают работу с архитектурой, данными, интерфейсами и интеграциями. Техническая документация помогает фиксировать результаты исследования; ИИ используется как вспомогательный инструмент, а не как отдельная специализация.',
    tasks: 'Что я делаю в проекте',
    plain: 'Простыми словами',
    closingTitle: 'Как я исследую программные системы',
    closing: 'Требования → компоненты и границы системы → архитектура и данные → интерфейсы и интеграции → сверка документации с кодом и тестами → выводы и риски. ИИ может помогать в исследовании, но его результаты проверяются по доступным техническим источникам.',
  },
  en: {
    eyebrow: 'SYSTEMS ANALYSIS · ARCHITECTURE · DATA · INTEGRATIONS',
    title: 'Selected projects and investigations',
    intro: 'Nine projects covering systems analysis, architecture, data, APIs, and integrations.',
    section: '9 projects — systems analysis, architecture, and integrations',

    note: 'The nine projects demonstrate work with architecture, data, interfaces, and integrations. Technical writing documents the investigation; AI is a supporting tool, not the primary specialization.',
    tasks: 'What I do in each project',
    plain: 'In simple terms',
    closingTitle: 'How I investigate software systems',
    closing: 'Requirements → system components and boundaries → architecture and data → interfaces and integrations → compare documentation with code and tests → findings and risks. AI can support the investigation, but its output is checked against available technical sources.'
  },
};

function categoryForProject(project) {
  const categories = {
    '01': 'api', '02': 'data', '03': 'ai', '04': 'architecture',
    '05': 'architecture', '06': 'architecture', '07': 'api',
    '08': 'ai', '09': 'data',
  };
  return categories[project.number] || 'other';
}

const FILTERS = {
  ru: [
    { id: 'all', label: 'Все проекты' },
    { id: 'api', label: 'API и интеграции' },
    { id: 'architecture', label: 'Архитектура' },
    { id: 'ai', label: 'AI и проверка' },
    { id: 'data', label: 'Данные' },
  ],
  en: [
    { id: 'all', label: 'All projects' },
    { id: 'api', label: 'APIs & integrations' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'ai', label: 'AI & verification' },
    { id: 'data', label: 'Data' },
  ],
};

export default function PortfolioShowcase({ language = 'ru' }) {
  const copy = COPY[language];
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const projects = PROJECTS[language] || PROJECTS.ru;
  const featuredProjects = useMemo(
    () => ['01', '03', '07'].map((number) => projects.find((project) => project.number === number)).filter(Boolean),
    [projects],
  );
  const filteredProjects = useMemo(
    () => activeFilter === 'all' ? projects : projects.filter((project) => categoryForProject(project) === activeFilter),
    [activeFilter, projects],
  );
  const activeFeature = featuredProjects[activeFeatureIndex] || featuredProjects[0];
  const filters = FILTERS[language] || FILTERS.ru;

  return (
    <section className="lego-portfolio" aria-labelledby="lego-portfolio-title">
      <div className="lego-portfolio-heading">
        <div>
          <h2 id="lego-portfolio-title">{copy.title}</h2>
          
        </div>

      </div>

      <section className="chroma-featured" aria-label={language === 'ru' ? 'Избранные проекты' : 'Featured projects'}>
        <div className="chroma-featured-copy">
          <span className="chroma-kicker">{language === 'ru' ? 'ИЗБРАННОЕ · 3 ПРОЕКТА' : 'SELECTED WORK · 3 PROJECTS'}</span>
          <p className="chroma-featured-index">{activeFeature?.number || '01'} <span>/ 09</span></p>
          <h3>{activeFeature?.title}</h3>
          <p>{activeFeature?.subtitle}</p>
          <div className="chroma-featured-actions">
            {(activeFeature?.url || activeFeature?.repoUrl) && (
              <a href={activeFeature.url || activeFeature.repoUrl} target="_blank" rel="noopener noreferrer">
                {language === 'ru' ? 'Открыть проект' : 'Open project'} <span aria-hidden="true">↗</span>
              </a>
            )}
            <div className="chroma-slider-controls" aria-label={language === 'ru' ? 'Переключить избранный проект' : 'Change featured project'}>
              <button type="button" onClick={() => setActiveFeatureIndex((index) => (index - 1 + featuredProjects.length) % featuredProjects.length)} aria-label={language === 'ru' ? 'Предыдущий проект' : 'Previous project'}>←</button>
              <span>{String(activeFeatureIndex + 1).padStart(2, '0')} / {String(featuredProjects.length).padStart(2, '0')}</span>
              <button type="button" onClick={() => setActiveFeatureIndex((index) => (index + 1) % featuredProjects.length)} aria-label={language === 'ru' ? 'Следующий проект' : 'Next project'}>→</button>
            </div>
          </div>
        </div>
        <div className="chroma-featured-art" data-project={activeFeature?.number || '01'} aria-hidden="true">
          <span className="chroma-art-orbit chroma-art-orbit-one" />
          <span className="chroma-art-orbit chroma-art-orbit-two" />
          <span className="chroma-art-shape chroma-art-shape-one" />
          <span className="chroma-art-shape chroma-art-shape-two" />
          <span className="chroma-art-number">{activeFeature?.number || '01'}</span>
          <span className="chroma-art-caption">SYSTEMS / API / EVIDENCE</span>
        </div>
      </section>

      <div className="chroma-project-toolbar">
        <div>
          <span className="chroma-kicker">{language === 'ru' ? 'КАТАЛОГ' : 'PROJECT INDEX'}</span>
          <h3>{language === 'ru' ? 'Все проекты' : 'All projects'}</h3>
          <p>{language === 'ru' ? 'Выбери направление — карточки покажут нужные проекты.' : 'Choose a discipline to narrow the project list.'}</p>
        </div>
        <div className="chroma-filters" role="group" aria-label={language === 'ru' ? 'Фильтр проектов' : 'Filter projects'}>
          {filters.map((filter) => (
            <button key={filter.id} type="button" className={activeFilter === filter.id ? 'is-active' : ''} aria-pressed={activeFilter === filter.id} onClick={() => setActiveFilter(filter.id)}>
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="lego-project-grid chroma-project-grid">
        {filteredProjects.map((project) => (
          <article
            className={project.action ? 'lego-project-card is-action' : (project.url || project.repoUrl) ? 'lego-project-card' : 'lego-project-card is-concept'}
            key={project.number}
            tabIndex={project.url || project.repoUrl ? 0 : -1}
            role={project.url || project.repoUrl ? 'link' : undefined}
            aria-label={(project.url || project.repoUrl) ? `Open project: ${project.title}` : project.title}

            onClick={(event) => {
              const destination = project.url || project.repoUrl;
              if (!destination || event.target.closest('a, button')) return;
              window.open(destination, '_blank', 'noopener,noreferrer');
            }}
            onKeyDown={(event) => {
              const destination = project.url || project.repoUrl;
              if (!destination || event.target !== event.currentTarget) return;
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                window.open(destination, '_blank', 'noopener,noreferrer');
              }
            }}
          >
            <div className="lego-project-image">
              {project.illustration === 'optical-coating' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <defs>
                    <pattern id="optical-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#d5c9b9" /></pattern>
                    <linearGradient id="optical-bg" x2="0" y2="1"><stop offset="0" stopColor="#f4f8ff"/><stop offset="1" stopColor="#dce8f4"/></linearGradient>
                  </defs>
                  <rect width="640" height="360" fill="url(#optical-bg)"/>
                  <rect width="640" height="360" fill="url(#optical-grid)"/>
                  <path d="M75 85 L210 155" stroke="#f4b942" strokeWidth="9" strokeLinecap="round"/>
                  <path d="M75 85 L210 155" stroke="#fff1b8" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M210 155 L330 155 L430 95" fill="none" stroke="#e6a23c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M210 155 L330 155 L430 95" fill="none" stroke="#fff2c6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <g stroke="#35465c" strokeWidth="2">
                    <rect x="95" y="235" width="450" height="58" rx="8" fill="#526b83"/>
                    <rect x="125" y="208" width="390" height="27" rx="5" fill="#e0a52e"/>
                    <rect x="155" y="180" width="330" height="28" rx="5" fill="#2f9b83"/>
                    <rect x="185" y="151" width="270" height="29" rx="5" fill="#3978c6"/>
                    <g fill="#f7d36b" stroke="#9d7421">
                      <circle cx="150" cy="208" r="7"/><circle cx="195" cy="208" r="7"/><circle cx="240" cy="208" r="7"/><circle cx="285" cy="208" r="7"/><circle cx="330" cy="208" r="7"/><circle cx="375" cy="208" r="7"/><circle cx="420" cy="208" r="7"/><circle cx="465" cy="208" r="7"/>
                    </g>
                    <g fill="#65c6ae" stroke="#267b69">
                      <circle cx="185" cy="180" r="7"/><circle cx="230" cy="180" r="7"/><circle cx="275" cy="180" r="7"/><circle cx="320" cy="180" r="7"/><circle cx="365" cy="180" r="7"/><circle cx="410" cy="180" r="7"/>
                    </g>
                    <g fill="#8bb8f0" stroke="#3268a8">
                      <circle cx="215" cy="151" r="7"/><circle cx="260" cy="151" r="7"/><circle cx="305" cy="151" r="7"/><circle cx="350" cy="151" r="7"/><circle cx="395" cy="151" r="7"/>
                    </g>
                  </g>
                  <g fill="#26394d" fontSize="13" fontWeight="900">
                    <text x="320" y="324" textAnchor="middle">SUBSTRATE · LAYER 1 · LAYER 2 · LAYER 3</text>
                    <text x="320" y="35" textAnchor="middle" letterSpacing="1">THIN-FILM OPTICAL COATING</text>
                  </g>
                  <path d="M450 95 L490 65" stroke="#e6a23c" strokeWidth="3" strokeDasharray="6 5"/>
                  <path d="M490 65 L510 67 L500 83" fill="none" stroke="#e6a23c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : project.illustration === 'agent-workbench' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#eaf0fb"/>
                  <path d="M320 135 L320 185 M155 185 L485 185 M155 185 L155 225 M320 185 L320 225 M485 185 L485 225" fill="none" stroke="#455a78" strokeWidth="8" strokeLinecap="round"/>
                  <g stroke="#243b63" strokeWidth="3">
                    <rect x="220" y="35" width="200" height="92" rx="12" fill="#263f75"/>
                    <rect x="238" y="20" width="38" height="20" rx="8" fill="#4d72b8"/><rect x="364" y="20" width="38" height="20" rx="8" fill="#4d72b8"/>
                    <circle cx="280" cy="72" r="8" fill="#f7d66b" stroke="none"/><circle cx="320" cy="72" r="8" fill="#f7d66b" stroke="none"/><circle cx="360" cy="72" r="8" fill="#f7d66b" stroke="none"/>
                    <text x="320" y="108" textAnchor="middle" fill="#fff" stroke="none" fontSize="18" fontWeight="900">AI AGENT</text>
                    <g transform="translate(55 225)"><rect width="200" height="100" rx="10" fill="#e2a52c"/><rect x="15" y="-13" width="35" height="18" rx="7" fill="#f2c65a"/><rect x="150" y="-13" width="35" height="18" rx="7" fill="#f2c65a"/><text x="100" y="58" textAnchor="middle" fill="#382b12" stroke="none" fontSize="18" fontWeight="900">PLANNER</text></g>
                    <g transform="translate(220 225)"><rect width="200" height="100" rx="10" fill="#268b73"/><rect x="15" y="-13" width="35" height="18" rx="7" fill="#54b69d"/><rect x="150" y="-13" width="35" height="18" rx="7" fill="#54b69d"/><text x="100" y="58" textAnchor="middle" fill="#fff" stroke="none" fontSize="18" fontWeight="900">TOOLS</text></g>
                    <g transform="translate(385 225)"><rect width="200" height="100" rx="10" fill="#8a56a8"/><rect x="15" y="-13" width="35" height="18" rx="7" fill="#b184c9"/><rect x="150" y="-13" width="35" height="18" rx="7" fill="#b184c9"/><text x="100" y="58" textAnchor="middle" fill="#fff" stroke="none" fontSize="18" fontWeight="900">VERIFY + MEMORY</text></g>
                  </g>
                  <text x="320" y="345" textAnchor="middle" fill="#34445f" fontSize="12" fontWeight="900" letterSpacing="1">AGENTIC WORKFLOW · PLAN · ACT · VERIFY</text>
                </svg>
              ) : project.illustration === 'ducks' ? (
                <svg className="lego-ducks-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <defs>
                    <linearGradient id="duck-sky" x2="0" y2="1"><stop offset="0" stopColor="#fff8dc"/><stop offset="1" stopColor="#dff1ed"/></linearGradient>
                    <filter id="duck-shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#425b52" floodOpacity=".18"/></filter>
                    <marker id="duck-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#527b83" strokeWidth="1.5"/></marker>
                  </defs>
                  <rect width="640" height="360" fill="url(#duck-sky)"/>
                  <path d="M0 286 Q150 258 300 286 T640 280 V360 H0Z" fill="#b9dfce"/>
                  <path d="M0 310 Q170 285 330 310 T640 302" fill="none" stroke="#8fc7b3" strokeWidth="3"/>
                  <g fill="none" stroke="#527b83" strokeWidth="4" strokeDasharray="7 7" markerEnd="url(#duck-arrow)">
                    <path d="M170 125 Q245 48 300 118"/>
                    <path d="M350 120 Q430 60 485 128"/>
                    <path d="M470 175 Q420 250 350 230"/>
                    <path d="M290 232 Q205 270 145 190"/>
                    <path d="M170 150 Q300 185 470 150" strokeDasharray="3 8" opacity=".65"/>
                  </g>
                  <g filter="url(#duck-shadow)">
                    <g transform="translate(82 94)">
                      <rect x="10" y="58" width="112" height="68" rx="22" fill="#f7c928" stroke="#c99513" strokeWidth="3"/>
                      <rect x="23" y="45" width="24" height="19" rx="8" fill="#ffdf58" stroke="#c99513" strokeWidth="2"/><rect x="83" y="45" width="24" height="19" rx="8" fill="#ffdf58" stroke="#c99513" strokeWidth="2"/>
                      <ellipse cx="70" cy="57" rx="43" ry="38" fill="#ffda3e" stroke="#c99513" strokeWidth="3"/>
                      <circle cx="56" cy="51" r="4" fill="#3c423b"/><circle cx="84" cy="51" r="4" fill="#3c423b"/>
                      <path d="M65 65 L95 70 L65 78 Q58 72 65 65Z" fill="#f28b28" stroke="#bd641d" strokeWidth="2"/>
                      <text x="70" y="150" textAnchor="middle" fill="#45635b" fontSize="12" fontWeight="900">SERVICE A</text>
                    </g>
                    <g transform="translate(255 55)">
                      <rect x="10" y="58" width="112" height="68" rx="22" fill="#f7c928" stroke="#c99513" strokeWidth="3"/>
                      <rect x="23" y="45" width="24" height="19" rx="8" fill="#ffdf58" stroke="#c99513" strokeWidth="2"/><rect x="83" y="45" width="24" height="19" rx="8" fill="#ffdf58" stroke="#c99513" strokeWidth="2"/>
                      <ellipse cx="70" cy="57" rx="43" ry="38" fill="#ffda3e" stroke="#c99513" strokeWidth="3"/>
                      <circle cx="56" cy="51" r="4" fill="#3c423b"/><circle cx="84" cy="51" r="4" fill="#3c423b"/>
                      <path d="M65 65 L95 70 L65 78 Q58 72 65 65Z" fill="#f28b28" stroke="#bd641d" strokeWidth="2"/>
                      <text x="70" y="150" textAnchor="middle" fill="#45635b" fontSize="12" fontWeight="900">SERVICE B</text>
                    </g>
                    <g transform="translate(435 100)">
                      <rect x="10" y="58" width="112" height="68" rx="22" fill="#f7c928" stroke="#c99513" strokeWidth="3"/>
                      <rect x="23" y="45" width="24" height="19" rx="8" fill="#ffdf58" stroke="#c99513" strokeWidth="2"/><rect x="83" y="45" width="24" height="19" rx="8" fill="#ffdf58" stroke="#c99513" strokeWidth="2"/>
                      <ellipse cx="70" cy="57" rx="43" ry="38" fill="#ffda3e" stroke="#c99513" strokeWidth="3"/>
                      <circle cx="56" cy="51" r="4" fill="#3c423b"/><circle cx="84" cy="51" r="4" fill="#3c423b"/>
                      <path d="M65 65 L95 70 L65 78 Q58 72 65 65Z" fill="#f28b28" stroke="#bd641d" strokeWidth="2"/>
                      <text x="70" y="150" textAnchor="middle" fill="#45635b" fontSize="12" fontWeight="900">DATABASE</text>
                    </g>
                    <g transform="translate(255 205) scale(.82)">
                      <rect x="10" y="58" width="112" height="68" rx="22" fill="#f7c928" stroke="#c99513" strokeWidth="3"/>
                      <rect x="23" y="45" width="24" height="19" rx="8" fill="#ffdf58" stroke="#c99513" strokeWidth="2"/><rect x="83" y="45" width="24" height="19" rx="8" fill="#ffdf58" stroke="#c99513" strokeWidth="2"/>
                      <ellipse cx="70" cy="57" rx="43" ry="38" fill="#ffda3e" stroke="#c99513" strokeWidth="3"/>
                      <circle cx="56" cy="51" r="4" fill="#3c423b"/><circle cx="84" cy="51" r="4" fill="#3c423b"/>
                      <path d="M65 65 L95 70 L65 78 Q58 72 65 65Z" fill="#f28b28" stroke="#bd641d" strokeWidth="2"/>
                      <text x="70" y="150" textAnchor="middle" fill="#45635b" fontSize="12" fontWeight="900">API GATEWAY</text>
                    </g>
                  </g>
                  <g fontSize="11" fontWeight="800" fill="#45635b">
                    <rect x="235" y="12" width="170" height="26" rx="13" fill="#fff" opacity=".9"/>
                    <text x="320" y="29" textAnchor="middle">C4 · CONNECTED COMPONENTS</text>
                    <text x="320" y="346" textAnchor="middle" fill="#527b83">REQUESTS · DATA · RELATIONSHIPS</text>
                  </g>
                </svg>
              ) : project.illustration === 'network' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <defs>
                    <pattern id="network-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#d5c9b9" /></pattern>
                    <linearGradient id="lego-bg" x2="0" y2="1"><stop offset="0" stopColor="#fff5df"/><stop offset="1" stopColor="#ead9bd"/></linearGradient>
                  </defs>
                  <rect width="640" height="360" fill="url(#lego-bg)"/>
                  <rect width="640" height="360" fill="url(#network-grid)"/>
                  <path d="M125 105 L285 175 L510 105 M125 265 L285 205 L510 265" fill="none" stroke="#8d9da2" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M125 105 L125 265 M510 105 L510 265" fill="none" stroke="#b7c4c5" strokeWidth="7" strokeDasharray="10 10"/>
                  <g stroke="#7b332b" strokeWidth="2">
                    <g transform="translate(65 67)">
                      <rect x="0" y="20" width="120" height="72" rx="8" fill="#d83b32"/><rect x="10" y="4" width="24" height="20" rx="8" fill="#ef6256"/><rect x="48" y="4" width="24" height="20" rx="8" fill="#ef6256"/><rect x="86" y="4" width="24" height="20" rx="8" fill="#ef6256"/><text x="60" y="64" textAnchor="middle" fill="#fff" stroke="none" fontSize="15" fontWeight="900">NODE A</text>
                    </g>
                    <g transform="translate(65 225)">
                      <rect x="0" y="20" width="120" height="72" rx="8" fill="#1769aa"/><rect x="10" y="4" width="24" height="20" rx="8" fill="#398ac5"/><rect x="48" y="4" width="24" height="20" rx="8" fill="#398ac5"/><rect x="86" y="4" width="24" height="20" rx="8" fill="#398ac5"/><text x="60" y="64" textAnchor="middle" fill="#fff" stroke="none" fontSize="15" fontWeight="900">NODE B</text>
                    </g>
                    <g transform="translate(455 67)">
                      <rect x="0" y="20" width="120" height="72" rx="8" fill="#2d944b"/><rect x="10" y="4" width="24" height="20" rx="8" fill="#51b66b"/><rect x="48" y="4" width="24" height="20" rx="8" fill="#51b66b"/><rect x="86" y="4" width="24" height="20" rx="8" fill="#51b66b"/><text x="60" y="64" textAnchor="middle" fill="#fff" stroke="none" fontSize="15" fontWeight="900">NODE C</text>
                    </g>
                    <g transform="translate(455 225)">
                      <rect x="0" y="20" width="120" height="72" rx="8" fill="#e3a323"/><rect x="10" y="4" width="24" height="20" rx="8" fill="#f3c14d"/><rect x="48" y="4" width="24" height="20" rx="8" fill="#f3c14d"/><rect x="86" y="4" width="24" height="20" rx="8" fill="#f3c14d"/><text x="60" y="64" textAnchor="middle" fill="#fff" stroke="none" fontSize="15" fontWeight="900">NODE D</text>
                    </g>
                  </g>
                  <g transform="translate(240 126)" stroke="#173d61" strokeWidth="3">
                    <rect x="0" y="22" width="160" height="112" rx="12" fill="#174f7d"/>
                    <rect x="12" y="2" width="30" height="25" rx="10" fill="#347fb0"/><rect x="65" y="2" width="30" height="25" rx="10" fill="#347fb0"/><rect x="118" y="2" width="30" height="25" rx="10" fill="#347fb0"/>
                    <g fill="#f5d36e" stroke="none"><circle cx="30" cy="63" r="7"/><circle cx="55" cy="63" r="7"/><circle cx="80" cy="63" r="7"/><circle cx="105" cy="63" r="7"/><circle cx="130" cy="63" r="7"/></g>
                    <text x="80" y="100" textAnchor="middle" fill="#fff" stroke="none" fontSize="17" fontWeight="900" letterSpacing="1">SWITCH</text>
                  </g>
                  <g stroke="#fff" strokeWidth="2">
                    <rect x="198" y="145" width="28" height="18" rx="4" fill="#efb52f"/><rect x="410" y="145" width="28" height="18" rx="4" fill="#efb52f"/><rect x="306" y="75" width="28" height="18" rx="4" fill="#efb52f"/>
                    <circle cx="211" cy="143" r="5" fill="#ffe18b"/><circle cx="423" cy="143" r="5" fill="#ffe18b"/><circle cx="319" cy="73" r="5" fill="#ffe18b"/>
                  </g>
                  <rect x="145" y="15" width="350" height="28" rx="14" fill="#fff" opacity=".9"/>
                  <text x="320" y="34" textAnchor="middle" fill="#304653" fontSize="12" fontWeight="900" letterSpacing="1">PACKET ROUTING · NETWORK SCHEDULE</text>
                </svg>
              ) : project.illustration === 'optics' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#edf4f7"/>
                  <path d="M55 180 L210 180" stroke="#e6a52e" strokeWidth="9" strokeLinecap="round"/>
                  <path d="M430 180 L585 180" stroke="#e6a52e" strokeWidth="9" strokeLinecap="round"/>
                  <path d="M210 180 L125 95" stroke="#d58a26" strokeWidth="5" fill="none"/>
                  <g stroke="#34495e" strokeWidth="2">
                    <rect x="210" y="95" width="38" height="170" rx="4" fill="#8ecae6"/>
                    <rect x="248" y="95" width="38" height="170" rx="4" fill="#b7d7a8"/>
                    <rect x="286" y="95" width="38" height="170" rx="4" fill="#e9c46a"/>
                    <rect x="324" y="95" width="38" height="170" rx="4" fill="#b7d7a8"/>
                    <rect x="362" y="95" width="38" height="170" rx="4" fill="#8ecae6"/>
                  </g>
                  <path d="M210 180 L400 180" stroke="#e6a52e" strokeWidth="6" fill="none"/>
                  <path d="M210 180 L125 95" stroke="#d58a26" strokeWidth="5" fill="none"/>
                  <path d="M400 180 L485 115" stroke="#2a9d8f" strokeWidth="5" fill="none"/>
                  <g fill="#34495e" fontSize="13" fontWeight="800">
                    <text x="320" y="55" textAnchor="middle">MULTILAYER THIN FILM</text>
                    <text x="105" y="78" textAnchor="middle">REFLECTION</text>
                    <text x="520" y="100" textAnchor="middle">TRANSMISSION</text>
                    <text x="320" y="300" textAnchor="middle">R(λ) · T(λ) · A(λ)</text>
                  </g>
                </svg>
              ) : project.illustration === 'claim-verification' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#f3eee4"/>
                  <path d="M145 174 H495" stroke="#64748b" strokeWidth="12" strokeLinecap="round" strokeDasharray="12 10"/>
                  <g stroke="#573c2b" strokeWidth="3">
                    <g transform="translate(38 92)">
                      <rect x="0" y="30" width="160" height="118" rx="12" fill="#f2b632"/>
                      <rect x="15" y="12" width="30" height="24" rx="9" fill="#ffd66b"/><rect x="65" y="12" width="30" height="24" rx="9" fill="#ffd66b"/><rect x="115" y="12" width="30" height="24" rx="9" fill="#ffd66b"/>
                      <text x="80" y="82" textAnchor="middle" fill="#3e3426" stroke="none" fontSize="16" fontWeight="900">AI CLAIM</text>
                      <text x="80" y="108" textAnchor="middle" fill="#3e3426" stroke="none" fontSize="12" fontWeight="800">"IT WORKS"</text>
                    </g>
                    <g transform="translate(250 55)">
                      <rect x="0" y="25" width="145" height="78" rx="10" fill="#2878b8"/>
                      <rect x="12" y="8" width="28" height="22" rx="8" fill="#58a3d8"/><rect x="58" y="8" width="28" height="22" rx="8" fill="#58a3d8"/><rect x="104" y="8" width="28" height="22" rx="8" fill="#58a3d8"/>
                      <text x="72" y="72" textAnchor="middle" fill="#fff" stroke="none" fontSize="13" fontWeight="900">SOURCE CODE</text>
                    </g>
                    <g transform="translate(250 205)">
                      <rect x="0" y="25" width="145" height="78" rx="10" fill="#2f914d"/>
                      <rect x="12" y="8" width="28" height="22" rx="8" fill="#65bd7b"/><rect x="58" y="8" width="28" height="22" rx="8" fill="#65bd7b"/><rect x="104" y="8" width="28" height="22" rx="8" fill="#65bd7b"/>
                      <text x="72" y="72" textAnchor="middle" fill="#fff" stroke="none" fontSize="13" fontWeight="900">TESTS / CI</text>
                    </g>
                    <g transform="translate(445 108)">
                      <rect x="0" y="28" width="155" height="112" rx="12" fill="#7a54a3"/>
                      <rect x="14" y="10" width="28" height="22" rx="8" fill="#a88bc6"/><rect x="63" y="10" width="28" height="22" rx="8" fill="#a88bc6"/><rect x="112" y="10" width="28" height="22" rx="8" fill="#a88bc6"/>
                      <text x="77" y="78" textAnchor="middle" fill="#fff" stroke="none" fontSize="15" fontWeight="900">EVIDENCE</text>
                      <text x="77" y="101" textAnchor="middle" fill="#eee5f7" stroke="none" fontSize="11" fontWeight="800">SUPPORTED?</text>
                    </g>
                  </g>
                  <g fill="#4a5568" fontSize="12" fontWeight="900">
                    <text x="320" y="25" textAnchor="middle">CLAIM → SOURCE → VERIFICATION</text>
                    <text x="320" y="335" textAnchor="middle">EVIDENCE · TRACEABILITY · LIMITS</text>
                  </g>
                </svg>
              ) : project.illustration === 'api-exchange' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#e8f1f8"/>
                  <path d="M225 165 L415 165" stroke="#455a64" strokeWidth="10" strokeDasharray="10 8"/>
                  <path d="M415 215 L225 215" stroke="#2e7d32" strokeWidth="10" strokeDasharray="10 8"/>
                  <g transform="translate(65 110)" stroke="#1b3a57" strokeWidth="2">
                    <rect x="0" y="22" width="160" height="115" rx="10" fill="#1976d2"/>
                    <rect x="14" y="4" width="32" height="22" rx="8" fill="#42a5f5"/><rect x="114" y="4" width="32" height="22" rx="8" fill="#42a5f5"/>
                    <text x="80" y="75" textAnchor="middle" fill="#fff" stroke="none" fontSize="15" fontWeight="900">CLIENT / API</text>
                    <text x="80" y="102" textAnchor="middle" fill="#bbdefb" stroke="none" fontSize="12" fontWeight="800">OPENAPI 3.1</text>
                  </g>
                  <g transform="translate(415 110)" stroke="#4a2c0a" strokeWidth="2">
                    <rect x="0" y="22" width="160" height="115" rx="10" fill="#ef6c00"/>
                    <rect x="14" y="4" width="32" height="22" rx="8" fill="#ffa726"/><rect x="114" y="4" width="32" height="22" rx="8" fill="#ffa726"/>
                    <text x="80" y="75" textAnchor="middle" fill="#fff" stroke="none" fontSize="15" fontWeight="900">SERVICE / DB</text>
                    <text x="80" y="102" textAnchor="middle" fill="#ffe0b2" stroke="none" fontSize="12" fontWeight="800">JSON · XML</text>
                  </g>
                  <text x="320" y="34" textAnchor="middle" fill="#263238" fontSize="12" fontWeight="900">REST &amp; SOAP API CONTRACTS</text>
                </svg>
              ) : project.illustration === 'data-organizer' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#f7efe0"/>
                  <rect x="85" y="65" width="470" height="245" rx="14" fill="#5d4037" stroke="#3e2723" strokeWidth="3"/>
                  <rect x="105" y="85" width="135" height="95" rx="8" fill="#d32f2f"/><text x="172" y="135" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">DIMENSIONS</text>
                  <rect x="252" y="85" width="135" height="95" rx="8" fill="#1976d2"/><text x="320" y="135" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">FACTS</text>
                  <rect x="400" y="85" width="135" height="95" rx="8" fill="#388e3c"/><text x="467" y="135" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">DMRS</text>
                  <rect x="105" y="195" width="208" height="95" rx="8" fill="#f9a825"/><text x="209" y="245" textAnchor="middle" fill="#3e2723" fontSize="14" fontWeight="900">DATA DICTIONARY</text>
                  <rect x="327" y="195" width="208" height="95" rx="8" fill="#7b1fa2"/><text x="431" y="245" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">OLAP CUBE_1111</text>
                  <text x="320" y="34" textAnchor="middle" fill="#3e2723" fontSize="12" fontWeight="900">ORACLE GLOBAL11 · DATA CATALOG</text>
                </svg>
              ) : project.illustration === 'architecture-models' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#eceef2"/>
                  <rect x="40" y="275" width="560" height="16" rx="8" fill="#b0bec5"/>
                  <rect x="65" y="153" width="115" height="122" rx="8" fill="#e53935"/><text x="122" y="218" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">RUDP</text>
                  <rect x="198" y="123" width="115" height="152" rx="8" fill="#1e88e5"/><text x="255" y="205" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="900">INFOTAINMENT</text>
                  <rect x="331" y="143" width="115" height="132" rx="8" fill="#43a047"/><text x="388" y="212" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">WOLFSSL</text>
                  <rect x="464" y="113" width="115" height="162" rx="8" fill="#fb8c00"/><text x="521" y="198" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">VALHALLA</text>
                  <text x="320" y="34" textAnchor="middle" fill="#263238" fontSize="12" fontWeight="900">C4 ARCHITECTURE CASE STUDIES</text>
                </svg>
              ) : (
                <img src={project.image} alt={project.alt} loading="lazy" />
              )}
              <span>{project.number}</span>
            </div>
            <div className="lego-project-content">
              <h4>{(project.url || project.repoUrl) ? <a href={project.url || project.repoUrl} target="_blank" rel="noopener noreferrer">{project.title} ↗</a> : project.title}</h4>
              <h5>{project.subtitle}</h5>
              <p className="lego-project-intro">{project.intro}</p>
              <h6>{copy.tasks}</h6>
              <ul>{project.tasks.map((task) => <li key={task}>{task}</li>)}</ul>
              <div className="lego-plain">
                <span>{copy.plain}</span>
                <p>{project.plain}</p>
              </div>
              {project.url ? (
                <a className="lego-project-link" href={project.url} target="_blank" rel="noopener noreferrer">{language === 'ru' ? 'Открыть проект' : 'Open project'} ↗</a>
              ) : null}

              {project.repoUrl && (
                <a className="lego-project-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  {language === 'ru' ? 'GitHub' : 'GitHub'} ↗
                </a>
              )}
              {project.ciUrl && (
                <a className="lego-project-link" href={project.ciUrl} target="_blank" rel="noopener noreferrer">
                  {language === 'ru' ? 'Результат CI' : 'CI result'} ↗
                </a>
              )}
            </div>
          </article>
        ))}
        {activeFilter !== 'docs' && (
          <article className="lego-project-card is-service-reference">
            <div className="lego-project-image" aria-hidden="true"><span>CMP</span></div>
            <div className="lego-project-content">
              <p className="chroma-kicker">{language === 'ru' ? 'ВНЕШНИЙ СЕРВИС · ИНТЕГРАЦИЯ' : 'EXTERNAL SERVICE · INTEGRATION'}</p>
              <h4><a href="https://soglasius.ru" target="_blank" rel="noopener noreferrer">Soglasius — {language === 'ru' ? 'управление согласиями' : 'consent management'} ↗</a></h4>
              <h5>Cookie consent management platform</h5>
              <p className="lego-project-intro">{language === 'ru'
                ? 'Настройка и подключение внешнего сервиса: баннер согласия, cookie-трекер и проверка состояния согласия. Это интеграция сторонней платформы, а не самостоятельно разработанный сервис.'
                : 'Configuration and integration of an external service: consent banner, cookie tracker, and consent-state checks. This is a third-party platform integration, not a service developed from scratch.'}</p>
              <div className="lego-plain">
                <span>{language === 'ru' ? 'Граница проекта' : 'Project boundary'}</span>
                <p>{language === 'ru'
                  ? 'Soglasius — сервис согласий. User Profile & Consents API в документационном портфолио — отдельная OpenAPI 3.1.0 спецификация; она не является API самого Soglasius.'
                  : 'Soglasius is the consent-management service. User Profile & Consents API in the documentation portfolio is a separate OpenAPI 3.1.0 specification; it is not Soglasius’s own API.'}</p>
              </div>
              <a className="lego-project-link" href="https://soglasius.ru" target="_blank" rel="noopener noreferrer">{language === 'ru' ? 'Открыть сервис' : 'Open service'} ↗</a>
              <a className="lego-project-link" href="https://soglasius.ru/knowledge-base/terms/" target="_blank" rel="noopener noreferrer">{language === 'ru' ? 'База знаний' : 'Knowledge base'} ↗</a>
            </div>
          </article>
        )}
      </div>
      {filteredProjects.length === 0 && <p className="chroma-empty">{language === 'ru' ? 'В этой категории пока нет проектов.' : 'No projects in this category yet.'}</p>}

      {activeFilter !== 'docs' && <SoapIntegrationCard language={language} />}

      <p className="lego-intro lego-intro-after-grid">{copy.note}</p>

      <a className="lego-audit-card" href={`${BASE}portfolio-audit.html`}>
        <span className="lego-audit-mark" aria-hidden="true">⌘</span>
        <span className="lego-audit-copy">
          <strong>{language === 'ru' ? 'Избранные публичные проекты' : 'Selected public projects'}</strong>
          <span>{language === 'ru' ? 'Подборка публичных проектов с кратким описанием и ссылками на исходники.' : 'A curated list of public projects with short descriptions and source links.'}</span>
        </span>
        <span className="lego-audit-arrow" aria-hidden="true">↗</span>
      </a>

      <section className="validation-method" aria-labelledby="validation-method-title">
        <h3 id="validation-method-title">{language === 'ru' ? 'Моя методика проверки' : 'My validation method'}</h3>
        <p>{language === 'ru' ? 'Проверка проходит по четырём слоям. Если данных недостаточно, это отмечается отдельно — пробелы не заполняются догадками.' : 'The review follows four layers. If evidence is missing, the gap is reported rather than filled with assumptions.'}</p>
        <ol>
          {(language === 'ru' ? [
            ['01 · Структура системы', 'Компоненты, границы ответственности, интерфейсы и потоки данных.'],
            ['02 · Код, API и тесты', 'Сверка реализации с OpenAPI/SOAP-контрактами, примерами и результатами тестов.'],
            ['03 · Проверка выводов ИИ', 'Поиск подтверждений в коде и документации, выявление противоречий и неподтверждённых утверждений.'],
            ['04 · Findings и риски', 'Фиксация доказательств, ограничений проверки, влияния и уровня риска.']
          ] : [
            ['01 · System structure', 'Components, responsibility boundaries, interfaces, and data flows.'],
            ['02 · Code, APIs, and tests', 'Compare implementation with OpenAPI/SOAP contracts, examples, and test results.'],
            ['03 · AI-output verification', 'Find evidence in code and documentation; identify contradictions and unsupported claims.'],
            ['04 · Findings and risks', 'Record evidence, validation limits, impact, and risk level.']
          ]).map(([title, description]) => <li key={title}><strong>{title}</strong><span>{description}</span></li>)}
        </ol>
      </section>

      <div className="lego-closing">
        <h3>{copy.closingTitle}</h3>
        <p>{copy.closing}</p>
      </div>
    </section>
  );
}
