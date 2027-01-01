import { useEffect, useMemo, useState } from 'react';
import PortfolioShowcase from './PortfolioShowcase';
import BauhausCube from './BauhausCube';
import { applyTheme, getStoredLanguage, getStoredTheme, saveLanguage } from './shared/preferences';

const PAGE_COPY = {
  ru: {
    eyebrow: 'СИСТЕМНЫЙ АНАЛИЗ · API · ВЕРИФИКАЦИЯ ИИ',
    title: 'Системный аналитик | Верификация API и ИИ-систем',
    subtitle: 'Анализирую API-контракты и архитектуру, проверяю поведение программных и ИИ-систем по коду, тестам и доступным доказательствам. Фиксирую подтверждения, ограничения и риски.',
    projects: '10 проектов',
    focus: 'Software · AI verification',
    stack: 'API · SQL · C4 · integrations',
    languages: 'Языки',
    languageNote: 'Языки репозиториев GitHub · доля по числу репозиториев, не по строкам кода.',
    loading: 'Статистика появится после загрузки данных GitHub.',
    footer: 'Портфолио: системный анализ и проверка ПО/ИИ · ekatmoz88-alt',
    theme: 'Тема',
    light: 'Светлая',
    dark: 'Тёмная',
    techWriting: 'Technical Writing ↗',
    soapTitle: 'UMMS SOAP Test Stand — локальный синтетический мок',
    soapSub: '3 операции: findRecord, applyChange, rollbackChange · endpoint http://127.0.0.1:8099/mock · 4 Python-теста · 1 XSD для findRecord',
    soapStatusDefault: 'NOT CONNECTED · local simulation only',
    soapSkipped: 'SKIPPED · no endpoint configured',
    soapChecking: 'CHECKING · SOAP POST...',
    soapResponds: 'ENDPOINT RESPONDS · HTTP',
    soapFault: 'SOAP FAULT · HTTP',
    soapUnreachable: 'ENDPOINT UNREACHABLE',
    soapRun: 'Локальная симуляция',
    soapCheck: 'Проверить реальный статус (SOAP POST)',
    soapReset: 'Сбросить'
  },
  en: {
    eyebrow: 'SYSTEMS ANALYSIS · API · AI VERIFICATION',
    title: 'Systems Analyst | API & AI Systems Verification',
    subtitle: 'I analyze API contracts and architecture, and verify software and AI systems against source code, tests, and available evidence. I document findings, limitations, and risks.',
    projects: '10 projects',
    focus: 'Software · AI verification',
    stack: 'API · SQL · C4 · integrations',
    languages: 'Languages',
    languageNote: 'Languages used in public GitHub repositories · share by repository count, not lines of code.',
    loading: 'Statistics will appear after GitHub data loads.',
    footer: 'Portfolio: systems analysis and software/AI verification · ekatmoz88-alt',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    techWriting: 'Technical Writing ↗',
    soapTitle: 'UMMS SOAP Test Stand — local synthetic mock',
    soapSub: '3 operations: findRecord, applyChange, rollbackChange · endpoint http://127.0.0.1:8099/mock · 4 Python tests · 1 XSD for findRecord',
    soapStatusDefault: 'NOT CONNECTED · local simulation only',
    soapSkipped: 'SKIPPED · no endpoint configured',
    soapChecking: 'CHECKING · SOAP POST...',
    soapResponds: 'ENDPOINT RESPONDS · HTTP',
    soapFault: 'SOAP FAULT · HTTP',
    soapUnreachable: 'ENDPOINT UNREACHABLE',
    soapRun: 'Local simulation',
    soapCheck: 'Check real status (SOAP POST)',
    soapReset: 'Reset'
  }
};

const BASE = import.meta.env.BASE_URL;
const PROFILE_URL = 'https://github.com/ekatmoz88-alt';
const TECH_WRITING_URL = 'https://ekatmoz88-alt.github.io/technical-writing-portfolio/';
const SOAP_ENDPOINT = 'http://127.0.0.1:8099/mock';

const SOAP_OPERATIONS = [
  { id: 'findRecord', title: 'findRecord', desc: '200 · findRecordResponse (DEMO-RECORD-001)' },
  { id: 'applyChange', title: 'applyChange', desc: '200 · status=APPLIED' },
  { id: 'rollbackChange', title: 'rollbackChange', desc: '200 · status=ROLLED_BACK · order previousState → newState → changeMetadata → reversalMetadata' }
];

const SOAP_FAULTS = [
  { id: 'invalid-xml', title: 'Malformed XML', desc: '500 · soap:Client Fault' },
  { id: 'invalid-namespace', title: 'Invalid namespace', desc: '500 · soap:Client Fault' },
  { id: 'invalid-order', title: 'Invalid rollback order', desc: '500 · soap:Client Fault' },
  { id: 'unknown-op', title: 'Unknown operation', desc: '500 · soap:Client Fault' }
];

function formatDate(value) {
  if (!value) return '—';
  return new Date(value).toLocaleDateString('ru-RU', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function RolePortfolio() {
  const [language, setLanguage] = useState(() => getStoredLanguage());
  const [theme, setTheme] = useState(() => getStoredTheme());
  const [cubeMode, setCubeMode] = useState(false);
  const copy = PAGE_COPY[language];
  const [githubData, setGithubData] = useState(null);

  const [soapPreset, setSoapPreset] = useState(SOAP_OPERATIONS[0].id);
  const [soapStatus, setSoapStatus] = useState(copy.soapStatusDefault);
  const [soapLog, setSoapLog] = useState('');

  useEffect(() => { applyTheme(theme); }, [theme]);

  useEffect(() => {
    let active = true;
    fetch(`${BASE}data/github.json`)
      .then((response) => {
        if (!response.ok) throw new Error('GitHub data is unavailable');
        return response.json();
      })
      .then((data) => {
        if (active) setGithubData(data);
      })
      .catch(() => {
        // Keep the empty-state fallback when GitHub data is unavailable.
      });
    return () => { active = false; };
  }, []);

  const languages = useMemo(() => {
    if (!githubData?.repositories) return [];
    const counts = githubData.repositories.reduce((result, repository) => {
      if (repository.language && !repository.private) {
        result[repository.language] = (result[repository.language] || 0) + 1;
      }
      return result;
    }, {});
    const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count, percent: Math.round((count / total) * 100) }))
      .sort((a, b) => b.count - a.count);
  }, [githubData]);

  async function runSoapPost() {
    if (!SOAP_ENDPOINT) {
      setSoapStatus(copy.soapSkipped);
      return;
    }
    setSoapStatus(copy.soapChecking);
    setSoapLog('');
    try {
      const res = await fetch(SOAP_ENDPOINT, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'text/xml; charset=utf-8', SOAPAction: '' },
        body: '<?xml version="1.0" encoding="UTF-8"?><soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body/></soap:Envelope>'
      });
      const text = await res.text();
      setSoapLog(text);
      setSoapStatus(res.ok ? `${copy.soapResponds} ${res.status}` : `${copy.soapFault} ${res.status}`);
    } catch (err) {
      setSoapStatus(copy.soapUnreachable);
      setSoapLog(String(err));
    }
  }

  function simulateSoap() {
    setSoapStatus('SIMULATION · local only · not connected');
    setSoapLog(copy.soapSub);
  }

  function resetSoap() {
    setSoapStatus(copy.soapStatusDefault);
    setSoapLog('');
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href={BASE}>PORTFOLIO <span>／ SYSTEMS ANALYSIS</span></a>
        <div className="topbar-right">
          <button type="button" className="theme-toggle" aria-pressed={theme === "dark"} onClick={() => setTheme((current) => current === "light" ? "dark" : "light")}>{copy.theme}: {theme === "light" ? copy.light : copy.dark}</button>
          <a className="github-link" href={TECH_WRITING_URL} target="_blank" rel="noopener noreferrer">{copy.techWriting}</a>
          <a className="github-link" href={PROFILE_URL} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </header>

      <main className="dashboard">
        <section className="hero profile-hero bauhaus-hero">
          <div className="bauhaus-hero-copy">
            <div className="bauhaus-identity">
              <img className="profile-avatar" src="https://avatars.githubusercontent.com/u/334588904?v=4" alt="Kate Motsar" />
              <div>
                <p className="eyebrow">{copy.eyebrow}</p>
                <p className="profile-name">Kate Motsar</p>
              </div>
            </div>
            <h1 className="bauhaus-title">SYSTEMS ANALYST</h1>
            <p className="bauhaus-subtitle">{copy.subtitle}</p>
            <div className="bauhaus-career-path" aria-label="Technical Writing to Systems Analysis to AI Systems Verification">
              <span>Technical Writing</span>
              <span className="bauhaus-path-arrow" aria-hidden="true">→</span>
              <span>Systems Analysis</span>
              <span className="bauhaus-path-arrow" aria-hidden="true">→</span>
              <span>AI Systems Verification</span>
            </div>
            <div className="profile-metrics">
              <span>{copy.projects}</span>
              <span>{copy.focus}</span>
              <span>{copy.stack}</span>
            </div>
          </div>

          <div className="bauhaus-hero-art">
            <div className="hero-cube-card">
              <svg className="hero-cube" viewBox="0 0 240 220" role="img" aria-labelledby="hero-cube-title">
                <title id="hero-cube-title">{language === 'ru' ? 'Куб проектов в стиле Баухаус' : 'Bauhaus project cube'}</title>
                <path d="M120 18 211 68 120 119 29 68Z" fill="#eaf5fa" stroke="#718d9b" strokeWidth="2"/>
                <path d="M29 68 120 119V205L29 153Z" fill="#c6e4f0" stroke="#718d9b" strokeWidth="2"/>
                <path d="M211 68 120 119V205L211 153Z" fill="#dceef5" stroke="#718d9b" strokeWidth="2"/>
                <path d="m120 18 0 101M29 68l91 51 91-51" fill="none" stroke="#718d9b" strokeWidth="1.5" opacity=".8"/>
                <path d="m67 47 53 29 53-29" fill="none" stroke="#e28a72" strokeWidth="8" strokeLinecap="round"/>
                <path d="M55 111 101 137v38l-46-26Z" fill="#f2c56b" opacity=".95"/>
                <path d="M139 137 185 111v38l-46 26Z" fill="#7fb5c9" opacity=".95"/>
                <circle cx="120" cy="68" r="13" fill="#e28a72" stroke="#fff" strokeWidth="3"/>
                <path d="m120 119 0 86" fill="none" stroke="#718d9b" strokeWidth="1.5" opacity=".6"/>
              </svg>
              <p>{language === 'ru' ? '10 проектов · одна карта' : '10 projects · one map'}</p>
              <button type="button" className="cube-launch" aria-pressed={cubeMode} onClick={() => setCubeMode((current) => !current)}>
                {cubeMode ? (language === 'ru' ? 'Вернуться к карточкам' : 'Back to project cards') : (language === 'ru' ? 'Исследовать 3D-куб ↗' : 'Explore the 3D cube ↗')}
              </button>
            </div>
          </div>

          <div className="hero-controls bauhaus-hero-controls">
            <div className="hero-language-switch" role="group" aria-label="Portfolio language">
              <button type="button" className={language === 'ru' ? 'active' : ''} aria-pressed={language === 'ru'} onClick={() => setLanguage(saveLanguage('ru'))}>Русский</button>
              <button type="button" className={language === 'en' ? 'active' : ''} aria-pressed={language === 'en'} onClick={() => setLanguage(saveLanguage('en'))}>English</button>
            </div>
            <a className="github-link" href={PROFILE_URL} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </section>

        {/* The ten project cards and their methodology come first. */}
        <div className="portfolio-showcase">
          {cubeMode
            ? <BauhausCube language={language} />
            : <PortfolioShowcase language={language} />}
        </div>

        {/* SOAP block: 3 operations + 4 faults, local endpoint only */}
        <section className="portfolio-data-footer" aria-label="UMMS SOAP test stand" id="soapDemo">
          <aside className="side-column">
            <section className="panel" aria-labelledby="soap-title">
              <div className="panel-heading">
                <h2 id="soap-title">{copy.soapTitle}</h2>
              </div>
              <p className="panel-note">{copy.soapSub}</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                {SOAP_OPERATIONS.map((op) => (
                  <button
                    key={op.id}
                    type="button"
                    onClick={() => setSoapPreset(op.id)}
                    aria-pressed={soapPreset === op.id}
                  >
                    {op.title}
                  </button>
                ))}
                {SOAP_FAULTS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSoapPreset(f.id)}
                    aria-pressed={soapPreset === f.id}
                  >
                    {f.title}
                  </button>
                ))}
              </div>
              <p className="panel-note">{soapStatus}</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                <button type="button" onClick={simulateSoap}>{copy.soapRun}</button>
                <button type="button" onClick={runSoapPost}>{copy.soapCheck}</button>
                <button type="button" onClick={resetSoap}>{copy.soapReset}</button>
              </div>
              {soapLog ? <pre className="soap-log">{soapLog}</pre> : null}
            </section>
          </aside>
        </section>

        {/* GitHub repository list and language statistics stay below the portfolio showcase. */}
        <section className="portfolio-data-footer" aria-label="GitHub language statistics">
          <aside className="side-column">
          <section className="panel" aria-labelledby="languages-title">
            <div className="panel-heading">
              <h2 id="languages-title">{copy.languages}</h2>
            </div>
            <p className="panel-note">{copy.languageNote}</p>
            {languages.length ? languages.map((language) => (
              <div className="language-row" key={language.name}>
                <div><span>{language.name}</span><strong>{language.percent}% · {language.count}</strong></div>
                <div className="bar-track"><span style={{ width: `${language.percent}%` }} /></div>
              </div>
            )) : <p className="empty-state">{copy.loading}</p>}
          </section>
          </aside>
        </section>
      </main>

      <footer className="footer">
        <span>{copy.footer}</span>
        <a href={TECH_WRITING_URL} target="_blank" rel="noopener noreferrer">Technical Writing ↗</a>
        <a href="https://www.linkedin.com/in/kate-motsar-b56974267/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </footer>
    </div>
  );
}
