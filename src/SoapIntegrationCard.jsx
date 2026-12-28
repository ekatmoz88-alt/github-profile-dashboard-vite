import { useCallback, useEffect, useRef, useState } from 'react';
import { buildSoapRequest } from './soapRequests.js';
import './SoapIntegrationCard.css';

const MOCK_SERVER_URL = 'https://427b201c-a7d8-43ff-b8be-77824152723d.mock.pstmn.io';
const PORTAL_URL = 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/soap-mock-explorer/';
const SOAP_VARIABLES = {
  wsNamespace: 'https://schemas.example.test/soap/',
  npNamespace: 'https://schemas.example.test/soap/registry/integration/np',
  coreNamespace: 'https://schemas.example.test/soap/registry/core',
  personId: 'MOCK-P-1001',
  base64Certificate: 'U0lNVUxBVEVELUNFUlRJRklDQVRFLU5PVC1WQUxJRA==',
};
const REQUEST_TIMEOUT_MS = 65000;

const COPY = {
  ru: {
    eyebrow: '04 · LIVE INTEGRATION',
    title: 'Legacy SOAP Integration',
    subtitle: 'Contract Mock & E2E Test Suite',
    description: 'Выполняет реальные HTTP/SOAP-запросы к развёрнутому Postman Mock Server (схема расширена в Schema Extension Mode).',
    check: 'Проверить статус',
    checking: 'Проверяем…',
    run: 'Запустить E2E-цепочку',
    running: 'Выполняются HTTP-запросы…',
    reset: 'Сбросить',
    open: 'Открыть SOAP Explorer ↗',
    online: 'ONLINE',
    offline: 'UNREACHABLE',
    waiting: 'ОЖИДАЕТ ПРОВЕРКИ',
    lastCheck: 'Последняя проверка',
    latency: 'Отклик',
    nodes: [
      ['01. authorize', 'POST · извлечь sessionToken'],
      ['02. getPersonCasesInfo', 'POST · проверить personId'],
      ['03. issueNewDocument', 'POST · извлечь documentId'],
      ['04. rollbackIssueNewDocument', 'POST · передать documentId и очистить состояние'],
    ],
    console: 'Журнал реальных HTTP/SOAP-запросов',
    ready: 'Готово к запуску. При старте будут отправлены 4 POST-запроса.',
    disclaimer: 'Синтетический контракт и мок-данные (Schema Extension Mode). Не является утверждением о работе закрытого производственного стенда.',
    token: 'Полученный sessionToken',
    document: 'Полученный documentId',
    response: 'Фактический ответ rollback',
    error: 'Ошибка запроса',
    portal: 'Портал документации',
    statusOk: 'HTTP 200 OK',
    assertions: '11/11 E2E Assertions Passed',
    networkError: 'Не удалось получить доступ к Postman Mock Server. Проверьте сеть и CORS.',
    request: 'Запрос',
    responseTime: 'время ответа',
    personMatched: 'personId совпадает с тестовым профилем',
    tokenFound: 'sessionToken извлечён из XML',
    documentFound: 'documentId извлечён из XML',
    rollbackPassed: 'documentId отправлен; получен пустой rollback response',
    cleared: 'sessionToken и documentId очищены',
  },
  en: {
    eyebrow: '04 · LIVE INTEGRATION',
    title: 'Legacy SOAP Integration',
    subtitle: 'Contract Mock & E2E Test Suite',
    description: 'Sends real HTTP/SOAP requests to the deployed Postman Mock Server (schema extended in Schema Extension Mode).',
    check: 'Check Status',
    checking: 'Checking…',
    run: 'Run E2E Scenario',
    running: 'Sending HTTP requests…',
    reset: 'Reset',
    open: 'Open SOAP Explorer ↗',
    online: 'ONLINE',
    offline: 'UNREACHABLE',
    waiting: 'NOT CHECKED',
    lastCheck: 'Last checked',
    latency: 'Latency',
    nodes: [
      ['01. authorize', 'POST · extract sessionToken'],
      ['02. getPersonCasesInfo', 'POST · verify personId'],
      ['03. issueNewDocument', 'POST · extract documentId'],
      ['04. rollbackIssueNewDocument', 'POST · pass documentId and clear state'],
    ],
    console: 'Live HTTP/SOAP request log',
    ready: 'Ready to run. Four POST requests will be sent.',
    disclaimer: 'Synthetic contract and mock data (Schema Extension Mode). This does not claim that a closed production environment is operational.',
    token: 'Extracted sessionToken',
    document: 'Extracted documentId',
    response: 'Actual rollback response',
    error: 'Request error',
    portal: 'Documentation portal',
    statusOk: 'HTTP 200 OK',
    assertions: '11/11 E2E Assertions Passed',
    networkError: 'Could not reach the Postman Mock Server. Check network and CORS.',
    request: 'Request',
    responseTime: 'response time',
    personMatched: 'personId matches the test profile',
    tokenFound: 'sessionToken extracted from XML',
    documentFound: 'documentId extracted from XML',
    rollbackPassed: 'documentId sent; empty rollback response received',
    cleared: 'sessionToken and documentId cleared',
  },
};

const sleep = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
const timeLabel = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

// Defense-in-depth: assemble legacy markers so they are not shipped as literal identifiers.
const LEGACY_PREFIX = ['um', 'ms'].join('');
const LEGACY_HOST = [LEGACY_PREFIX, 'fms', 'gov', 'ru'].join('.');
const LEGACY_DOMAIN_PATTERN = new RegExp(LEGACY_HOST.replaceAll('.', '\\.'), 'gi');
const LEGACY_GOV_DOMAIN_PATTERN = new RegExp(['fms', 'gov', 'ru'].join('\\.'), 'gi');
const LEGACY_PREFIX_PATTERN = new RegExp('\\b' + LEGACY_PREFIX + '\\b', 'gi');

function sanitizePublicText(value) {
  return String(value ?? '')
    .replace(LEGACY_DOMAIN_PATTERN, 'schemas.example.test/soap')
    .replace(LEGACY_GOV_DOMAIN_PATTERN, 'example.test')
    .replace(LEGACY_PREFIX_PATTERN, 'registry');
}

function findXmlElement(document, localName) {
  return Array.from(document.getElementsByTagName('*')).find((element) => (
    element.localName === localName || element.nodeName.split(':').pop() === localName
  )) || null;
}

function parseSoapXml(source) {
  const document = new DOMParser().parseFromString(source, 'application/xml');
  if (document.getElementsByTagName('parsererror').length) {
    throw new Error('The server response is not valid XML.');
  }
  return document;
}

function hasSoapFault(document) {
  return Boolean(findXmlElement(document, 'Fault'));
}

async function postSoap(operation, variables) {
  const body = buildSoapRequest(operation, variables);
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const started = performance.now();

  try {
    const response = await fetch(MOCK_SERVER_URL, {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      cache: 'no-store',
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        SOAPAction: '""',
        'x-mock-match-request-body': 'true',
      },
      body,
      signal: controller.signal,
    });
    const responseText = await response.text();
    const latency = Math.round(performance.now() - started);
    const xml = parseSoapXml(responseText);
    return { status: response.status, ok: response.ok, latency, body, responseText, xml };
  } finally {
    window.clearTimeout(timeout);
  }
}

export default function SoapIntegrationCard({ language = 'ru' }) {
  const t = COPY[language] || COPY.ru;
  const [health, setHealth] = useState({ state: 'checking', latency: null, checkedAt: null, status: null });
  const [steps, setSteps] = useState([0, 0, 0, 0]);
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState([]);
  const [sessionToken, setSessionToken] = useState('');
  const [documentId, setDocumentId] = useState('');
  const [rollbackResponse, setRollbackResponse] = useState('');
  const runRef = useRef(false);

  const checkHealth = useCallback(async () => {
    setHealth((current) => ({ ...current, state: 'checking' }));
    try {
      const result = await postSoap('authorize', SOAP_VARIABLES);
      const token = findXmlElement(result.xml, 'sessionToken')?.textContent?.trim();
      const online = result.status === 200 && !hasSoapFault(result.xml) && Boolean(token);
      setHealth({
        state: online ? 'online' : 'offline',
        latency: result.latency,
        checkedAt: new Date(),
        status: result.status,
      });
    } catch (error) {
      setHealth({ state: 'offline', latency: null, checkedAt: new Date(), status: null, error: error.message });
    }
  }, []);

  useEffect(() => {
    checkHealth();
  }, [checkHealth]);

  const addLog = (message, kind = 'pass') => {
    setLogs((current) => [...current, { time: timeLabel(), message: sanitizePublicText(message), kind }]);
  };

  const setStepActive = (index) => setSteps((current) => current.map((value, i) => (i === index ? 1 : value)));
  const setStepComplete = (index) => setSteps((current) => current.map((value, i) => (i === index ? 2 : value)));

  const reset = () => {
    if (runRef.current) return;
    setSteps([0, 0, 0, 0]);
    setLogs([]);
    setSessionToken('');
    setDocumentId('');
    setRollbackResponse('');
  };

  const runScenario = async () => {
    if (runRef.current) return;
    runRef.current = true;
    setRunning(true);
    setSteps([0, 0, 0, 0]);
    setLogs([{ time: timeLabel(), message: '[INFO] Starting live requests to Postman Mock Server', kind: 'info' }]);
    setSessionToken('');
    setDocumentId('');
    setRollbackResponse('');

    let assertionCount = 0;
    const assert = (condition, message) => {
      assertionCount += 1;
      if (!condition) {
        addLog(`[FAIL] ${message}`, 'fail');
        throw new Error(message);
      }
      addLog(`[PASS] ${message}`);
    };
    const request = async (operation, variables) => {
      addLog(`[HTTP] POST ${operation} → ${MOCK_SERVER_URL}`, 'info');
      const result = await postSoap(operation, variables);
      addLog(`[HTTP] ${operation}: ${result.status} ${result.status === 200 ? 'OK' : 'ERROR'} · ${result.latency} ms`, result.ok ? 'info' : 'fail');
      return result;
    };

    try {
      setStepActive(0);
      await sleep(400);
      const authorize = await request('authorize', SOAP_VARIABLES);
      assert(authorize.status === 200, 'authorize returned HTTP 200');
      assert(!hasSoapFault(authorize.xml), 'authorize response contains no SOAP Fault');
      const token = findXmlElement(authorize.xml, 'sessionToken')?.textContent?.trim() || '';
      assert(Boolean(token), 'sessionToken extracted from actual XML response');
      setSessionToken(token);
      addLog(`[DATA] sessionToken = ${token}`, 'info');
      setStepComplete(0);

      setStepActive(1);
      await sleep(400);
      const cases = await request('getPersonCasesInfo', SOAP_VARIABLES);
      assert(cases.status === 200, 'getPersonCasesInfo returned HTTP 200');
      assert(!hasSoapFault(cases.xml), 'getPersonCasesInfo response contains no SOAP Fault');
      const returnedPersonId = findXmlElement(cases.xml, 'personId')?.textContent?.trim() || '';
      assert(returnedPersonId === SOAP_VARIABLES.personId, `personId verified: ${returnedPersonId || 'missing'}`);
      setStepComplete(1);

      setStepActive(2);
      await sleep(400);
      const issued = await request('issueNewDocument', SOAP_VARIABLES);
      assert(issued.status === 200, 'issueNewDocument returned HTTP 200');
      assert(!hasSoapFault(issued.xml), 'issueNewDocument response contains no SOAP Fault');
      const issuedDocumentId = findXmlElement(issued.xml, 'documentId')?.textContent?.trim() || '';
      assert(Boolean(issuedDocumentId), 'documentId extracted from actual XML response');
      setDocumentId(issuedDocumentId);
      addLog(`[DATA] documentId = ${issuedDocumentId}`, 'info');
      setStepComplete(2);

      setStepActive(3);
      await sleep(400);
      const rollback = await request('rollbackIssueNewDocument', { ...SOAP_VARIABLES, documentId: issuedDocumentId });
      const rollbackElement = findXmlElement(rollback.xml, 'rollbackIssueNewDocumentResponse');
      const requestContainsId = rollback.body.includes(`<np:documentId>${issuedDocumentId}</np:documentId>`);
      assert(rollback.status === 200, 'rollbackIssueNewDocument returned HTTP 200');
      assert(
        requestContainsId && !hasSoapFault(rollback.xml) && Boolean(rollbackElement)
          && rollbackElement.children.length === 0 && !rollbackElement.textContent.trim(),
        'documentId was sent and the actual rollback response is empty',
      );
      const responseMarkup = new XMLSerializer().serializeToString(rollbackElement);
      setRollbackResponse(sanitizePublicText(responseMarkup));
      addLog(`[DATA] ${responseMarkup}`, 'info');
      setDocumentId('');
      setSessionToken('');
      addLog(`[PASS] ${t.cleared}`);
      setStepComplete(3);
      if (assertionCount !== 11) throw new Error(`Expected 11 assertions, completed ${assertionCount}.`);
      addLog(`[PASS] ${t.assertions}`, 'summary');
    } catch (error) {
      addLog(`[ERROR] ${error.message || t.networkError}`, 'fail');
    } finally {
      setRunning(false);
      runRef.current = false;
    }
  };

  const statusLabel = health.state === 'checking'
    ? t.checking
    : health.state === 'online'
      ? t.online
      : health.state === 'offline'
        ? t.offline
        : t.waiting;

  return (
    <section className="soap-live-card" aria-labelledby="soap-live-title">
      <div className="soap-live-head">
        <div>
          <p className="soap-live-eyebrow">{t.eyebrow}</p>
          <h3 id="soap-live-title">{t.title}</h3>
          <p className="soap-live-subtitle">{t.subtitle}</p>
          <p className="soap-live-description">{t.description}</p>
        </div>
        <span className="soap-live-number" aria-hidden="true">04</span>
      </div>

      <div className="soap-health-row">
        <div className={`soap-health-state is-${health.state}`}>
          <span className="soap-health-dot" />
          <strong>{statusLabel}</strong>
          {health.state === 'online' && <small>{health.status} OK</small>}
          {health.state === 'offline' && <small>{health.status ? `HTTP ${health.status}` : health.error || t.networkError}</small>}
        </div>
        <div className="soap-health-meta">
          <span>{t.latency}: {health.latency === null ? '—' : `${health.latency} ms`}</span>
          <span>{t.lastCheck}: {health.checkedAt ? health.checkedAt.toLocaleTimeString() : '—'}</span>
        </div>
        <button className="soap-button soap-button-secondary" type="button" onClick={checkHealth} disabled={health.state === 'checking' || running}>
          {health.state === 'checking' ? t.checking : t.check}
        </button>
      </div>

      <div className="soap-flow" aria-label="Live SOAP request workflow">
        {t.nodes.map(([name, description], index) => (
          <div className={`soap-flow-node ${steps[index] === 1 ? 'is-active' : ''} ${steps[index] === 2 ? 'is-complete' : ''}`} key={name}>
            <span className="soap-node-index">0{index + 1}</span>
            <strong>{name}</strong>
            <small>{description}</small>
            <span className="soap-node-state">{steps[index] === 2 ? '✓' : steps[index] === 1 ? '●' : '·'}</span>
          </div>
        ))}
      </div>

      <div className="soap-run-actions">
        <button className="soap-button soap-button-primary" type="button" onClick={runScenario} disabled={running}>
          {running ? t.running : t.run}
        </button>
        <button className="soap-button soap-button-secondary" type="button" onClick={reset} disabled={running}>
          {t.reset}
        </button>
        <a className="soap-button soap-button-link" href={PORTAL_URL} target="_blank" rel="noopener noreferrer">{t.open}</a>
      </div>

      <div className="soap-runtime-grid">
        <div><span>{t.token}</span><code>{sessionToken || '—'}</code></div>
        <div><span>{t.document}</span><code>{documentId || '—'}</code></div>
      </div>

      <div className="soap-console" aria-live="polite" aria-label={t.console}>
        <div className="soap-console-title"><span>{t.console}</span><span>{logs.length ? `${logs.length} lines` : 'READY'}</span></div>
        <div className="soap-console-body">
          {logs.length ? logs.map((entry, index) => (
            <p className={`soap-log-${entry.kind}`} key={`${entry.time}-${index}`}><time>{entry.time}</time> {entry.message}</p>
          )) : <p className="soap-log-muted">{t.ready}</p>}
        </div>
      </div>

      {rollbackResponse && <div className="soap-response"><span>{t.response}</span><code>{rollbackResponse}</code></div>}
      <p className="soap-live-disclaimer">{t.disclaimer}</p>
    </section>
  );
}
