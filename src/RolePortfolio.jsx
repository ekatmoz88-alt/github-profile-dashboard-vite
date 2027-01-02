import { useEffect, useMemo, useState } from 'react';
import PortfolioShowcase from './PortfolioShowcase';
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

function buildSoapPayload(preset) {
  const envelopeStart = '<?xml version="1.0" encoding="UTF-8"?><soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:ws="urn:example:legacy-soap:ws" xmlns:data="urn:example:legacy-soap:data"><soap:Body>';
  const envelopeEnd = '</soap:Body></soap:Envelope>';
  const operation = (name, inner = '') => envelopeStart + '<ws:' + name + '>' + inner + '</ws:' + name + '>' + envelopeEnd;

  if (preset === 'findRecord') {
    return operation('findRecord', '<arg0><in><data:recordId>DEMO-RECORD-001</data:recordId></in></arg0>');
  }
  if (preset === 'applyChange') {
    return operation('applyChange', '<arg0><in><data:changeId>DEMO-CHANGE-001</data:changeId></in></arg0>');
  }
  if (preset === 'rollbackChange') {
    return operation('rollbackChange', '<arg0><in><data:previousState>NEW</data:previousState><data:newState>APPLIED</data:newState><data:changeMetadata>DEMO-CHANGE-001</data:changeMetadata><data:reversalMetadata>DEMO-ROLLBACK-001</data:reversalMetadata></in></arg0>');
  }
  if (preset === 'invalid-xml') {
    return envelopeStart + '<ws:findRecord><arg0></soap:Body></soap:Envelope>';
  }
  if (preset === 'invalid-namespace') {
    return '<?xml version="1.0"?><soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:bad="urn:wrong"><soap:Body><bad:findRecord/></soap:Body></soap:Envelope>';
  }
  if (preset === 'invalid-order') {
    return operation('rollbackChange', '<arg0><in><data:newState>APPLIED</data:newState><data:previousState>NEW</data:previousState><data:changeMetadata>DEMO-CHANGE-001</data:changeMetadata><data:reversalMetadata>DEMO-ROLLBACK-001</data:reversalMetadata></in></arg0>');
  }
  if (preset === 'unknown-op') {
    return operation('unknownOperation');
  }
  throw new Error('Unknown SOAP scenario: ' + preset);
}

function simulateSoapResult(preset) {
  const fault = (message) => ({
    status: 500,
    body: '<?xml version="1.0" encoding="UTF-8"?>\\n<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body><soap:Fault><faultcode>soap:Client</faultcode><faultstring>' + message + '</faultstring></soap:Fault></soap:Body></soap:Envelope>'
  });
  if (preset === 'findRecord') return { status: 200, body: '<ws:findRecordResponse>\\n  <return><out><totalCount>1</totalCount><record><recordId>DEMO-RECORD-001</recordId><label>Sample record</label><active>true</active></record></out></return>\\n</ws:findRecordResponse>' };
  if (preset === 'applyChange') return { status: 200, body: '<ws:applyChangeResponse><return><status>APPLIED</status><simulation>true</simulation></return></ws:applyChangeResponse>' };
  if (preset === 'rollbackChange') return { status: 200, body: '<ws:rollbackChangeResponse><return><status>ROLLED_BACK</status><simulation>true</simulation></return></ws:rollbackChangeResponse>' };
  if (preset === 'invalid-xml') return fault('Opening and ending tag mismatch');
  if (preset === 'invalid-namespace') return fault('Operation must use the synthetic WS namespace');
  if (preset === 'invalid-order') return fault('Invalid change element order');
  if (preset === 'unknown-op') return fault('Unsupported demonstration operation: unknownOperation');
  return fault('Unknown SOAP scenario');
}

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
    setSoapStatus(copy.soapChecking);
    setSoapLog('');
    try {
      const payload = buildSoapPayload(soapPreset);
      const res = await fetch(SOAP_ENDPOINT, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'text/xml; charset=utf-8' },
        body: payload
      });
      const responseText = await res.text();
      setSoapLog(responseText || '(empty response)');
      setSoapStatus(res.ok ? `${copy.soapResponds} ${res.status}` : `${copy.soapFault} ${res.status}`);
    } catch (err) {
      setSoapStatus(copy.soapUnreachable);
      setSoapLog(`Не удалось обратиться к ${SOAP_ENDPOINT}. Проверь, что локальный mock server запущен.\\n${String(err)}`);
    }
  }

  function simulateSoap() {
    const result = simulateSoapResult(soapPreset);
    const selected = [...SOAP_OPERATIONS, ...SOAP_FAULTS].find((item) => item.id === soapPreset);
    setSoapStatus(`SIMULATION · HTTP ${result.status} · ${selected?.title || soapPreset}`);
    setSoapLog(result.body);
  }

  function resetSoap() {
    setSoapPreset(SOAP_OPERATIONS[0].id);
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
          <PortfolioShowcase language={language} />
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
