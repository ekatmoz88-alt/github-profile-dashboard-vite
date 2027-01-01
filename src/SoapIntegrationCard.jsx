import { useState } from 'react';
import './SoapIntegrationCard.css';

const LOCAL_MOCK_ENDPOINT = 'http://127.0.0.1:8099/mock';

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

const COPY = {
  ru: {
    eyebrow: '04 · SOAP TEST STAND',
    title: 'UMMS SOAP Test Stand',
    subtitle: 'Локальный синтетический SOAP 1.1 мок',
    description: '3 операции: findRecord, applyChange, rollbackChange. Endpoint http://127.0.0.1:8099/mock. 4 Python-теста, 1 XSD для findRecord. Не подключение к реальному UMMS.',
    statusDefault: 'NOT CONNECTED · local simulation only',
    skipped: 'SKIPPED · no endpoint configured',
    checking: 'CHECKING · SOAP POST...',
    responds: 'ENDPOINT RESPONDS · HTTP',
    fault: 'SOAP FAULT · HTTP',
    unreachable: 'ENDPOINT UNREACHABLE',
    simulate: 'Локальная симуляция',
    check: 'Проверить реальный статус (SOAP POST)',
    reset: 'Сбросить'
  },
  en: {
    eyebrow: '04 · SOAP TEST STAND',
    title: 'UMMS SOAP Test Stand',
    subtitle: 'Local synthetic SOAP 1.1 mock',
    description: '3 operations: findRecord, applyChange, rollbackChange. Endpoint http://127.0.0.1:8099/mock. 4 Python tests, 1 XSD for findRecord. Not a connection to real UMMS.',
    statusDefault: 'NOT CONNECTED · local simulation only',
    skipped: 'SKIPPED · no endpoint configured',
    checking: 'CHECKING · SOAP POST...',
    responds: 'ENDPOINT RESPONDS · HTTP',
    fault: 'SOAP FAULT · HTTP',
    unreachable: 'ENDPOINT UNREACHABLE',
    simulate: 'Local simulation',
    check: 'Check real status (SOAP POST)',
    reset: 'Reset'
  }
};

export default function SoapIntegrationCard({ language = 'ru' }) {
  const t = COPY[language] || COPY.ru;
  const [preset, setPreset] = useState(SOAP_OPERATIONS[0].id);
  const [status, setStatus] = useState(t.statusDefault);
  const [log, setLog] = useState('');

  async function runPost() {
    if (!LOCAL_MOCK_ENDPOINT) {
      setStatus(t.skipped);
      return;
    }
    setStatus(t.checking);
    setLog('');
    try {
      const res = await fetch(LOCAL_MOCK_ENDPOINT, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'text/xml; charset=utf-8', SOAPAction: '' },
        body: '<?xml version="1.0" encoding="UTF-8"?><soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body/></soap:Envelope>'
      });
      const text = await res.text();
      setLog(text);
      setStatus(res.ok ? `${t.responds} ${res.status}` : `${t.fault} ${res.status}`);
    } catch (err) {
      setStatus(t.unreachable);
      setLog(String(err));
    }
  }

  return (
    <section className="soap-live-card" aria-labelledby="soap-live-title">
      <div className="soap-live-head">
        <div>
          <p className="soap-live-eyebrow">{t.eyebrow}</p>
          <h3 id="soap-live-title">{t.title}</h3>
          <p className="soap-live-subtitle">{t.subtitle}</p>
          <p className="soap-live-description">{t.description}</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '12px 0' }}>
        {SOAP_OPERATIONS.map((op) => (
          <button key={op.id} type="button" onClick={() => setPreset(op.id)} aria-pressed={preset === op.id}>
            {op.title}
          </button>
        ))}
        {SOAP_FAULTS.map((f) => (
          <button key={f.id} type="button" onClick={() => setPreset(f.id)} aria-pressed={preset === f.id}>
            {f.title}
          </button>
        ))}
      </div>

      <p>{status}</p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '12px 0' }}>
        <button type="button" onClick={() => { setStatus('SIMULATION · local only · not connected'); setLog(t.description); }}>{t.simulate}</button>
        <button type="button" onClick={runPost}>{t.check}</button>
        <button type="button" onClick={() => { setStatus(t.statusDefault); setLog(''); }}>{t.reset}</button>
      </div>

      {log ? <pre>{log}</pre> : null}
    </section>
  );
}
