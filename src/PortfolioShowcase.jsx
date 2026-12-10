import { useState } from 'react';
import './PortfolioShowcase.css';

const PROJECTS = {
  ru: [
    {
      number: '01',
      title: 'Документация API и анализ интеграций',
      url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
      repoUrl: 'https://github.com/ekatmoz88-alt/api-docs-portfolio-v2',
      subtitle: 'Контракты REST и SOAP, структура запросов и ответов',
      illustration: 'api-exchange',
      alt: 'Два набора LEGO, соединённые для обмена деталями',
      intro: 'Документирование интерфейсов REST и SOAP, структуры запросов и ответов, а также правил обмена данными между системами.',
    },
    {
      number: '02',
      title: 'Oracle Global11: модель данных',
      url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/',
      repoUrl: 'https://github.com/ekatmoz88-alt/global11-demo-data-platform',
      subtitle: 'Структура базы данных и связи между объектами',
      illustration: 'data-organizer',
      alt: 'Отсортированные детали LEGO в органайзере',
      intro: 'Анализ структуры Oracle, таблиц, связей, словаря данных и представлений для OLAP.',
    },
    {
      number: '03',
      title: 'ППО / АРМ',
      url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      subtitle: 'Архитектура единого программного комплекса и обмен данными',
      illustration: 'territory-city',
      alt: 'Единый программный комплекс с несколькими взаимосвязанными контурами',
      intro: 'Анализ единого программного комплекса: стационарный, мобильный и шлюзовой контуры, структуры баз данных и правила межмодульного обмена.',
    },
    {
      number: '04',
      title: 'Исследование архитектуры программных систем',
      subtitle: 'Анализ компонентов и связей по исходному коду',
      illustration: 'architecture-models',
      alt: 'Несколько архитектурных моделей LEGO',
      intro: 'Исследование структуры программных систем, подтверждение архитектурных выводов по исходному коду.',
    },
    {
      number: '05',
      title: 'Документация сетевого планировщика',
      url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/',
      repoUrl: 'https://github.com/ekatmoz88-alt/network-schedule-docs',
      subtitle: 'Как устроена сеть: узлы, маршруты и передача пакетов',
      illustration: 'network',
      alt: 'LEGO-сеть: узлы соединены каналами с центральным коммутатором, по каналам передаются пакеты',
      intro: 'Анализ сетевой топологии, передачи пакетов, маршрутизации, временных слотов и условий возникновения конфликтов.',
    },
    {
      number: '06',
      title: 'QuietGridLabs C4 Editor',
      url: 'https://ekatmoz88-alt.github.io/quietgridlabs-c4-editor/',
      repoUrl: 'https://github.com/ekatmoz88-alt/quietgridlabs-c4-editor',
      subtitle: 'Редактор архитектурных схем C4',
      illustration: 'ducks',
      alt: 'Жёлтые LEGO-утята соединены линиями и стрелками, показывающими связи между элементами архитектуры',
      intro: 'Визуальное построение архитектурных схем: размещение компонентов, описание связей и представление системы на уровнях C4.',
    },
    {
      number: '07',
      title: 'UMMS SOAP Reference',
      url: 'https://umms-soap-reference.vercel.app/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      subtitle: 'Как устроен исторический SOAP-интерфейс UMMS',
      illustration: 'api-exchange',
      alt: 'Схема обмена данными между SOAP-клиентом и сервисом',
      intro: 'Исследую исторический .NET SOAP-прокси UMMS, разбираю доступные операции и оформляю подтверждённые сведения в отдельный справочник',
    },
    {
      number: '08',
      title: 'Agentic AI Workbench: мультиагентный прототип',
      repoUrl: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench',
      subtitle: 'Последовательная работа специализированных ИИ-агентов',
      illustration: 'agent-workbench',
      alt: 'LEGO-блоки Analyst, Architect, Developer, Technical Writer и QA соединены в команду AI-агентов',
      intro: 'Прототип объединяет пять специализированных агентов для анализа задачи, проектирования решения, подготовки плана, документации и проверки.',
    },
    {
      number: '09',
      title: 'Film Optics Analyzer: анализ оптики плёнок',
      url: 'https://github.com/ekatmoz88-alt/film-optics-analyzer/releases/tag/v1.0.0',
      repoUrl: 'https://github.com/ekatmoz88-alt/film-optics-analyzer',
      urlLabel: 'Скачать программу (v1.0.0)',
      subtitle: 'Расчёт оптических характеристик многослойных тонких плёнок',
      illustration: 'optics',
      alt: 'Свет проходит через несколько тонких оптических слоёв',
      intro: 'Бесплатное open-source Python-приложение (MIT) для расчёта оптических характеристик многослойных тонкоплёночных структур.',
    },
    {
      number: '10',
      title: 'AI Claim Verification',
      repoUrl: 'https://github.com/ekatmoz88-alt/ai-claim-verification',
      subtitle: 'Проверка технических утверждений, созданных ИИ',
      illustration: 'claim-verification',
      alt: 'LEGO-схема: утверждение ИИ проверяется по коду, конфигурации и CI, затем проходит контроль публикации',
      intro: 'Инструмент проверяет технические утверждения, созданные ИИ, и оценивает, достаточно ли у них подтверждений в исходных материалах проекта.',
      status: 'Инструмент проверки · репозиторий GitHub',
    }
  ],
  en: [
    {
      number: '01',
      title: 'API Documentation & Integration Analysis',
      url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
      repoUrl: 'https://github.com/ekatmoz88-alt/api-docs-portfolio-v2',
      subtitle: 'How separate parts exchange information',
      illustration: 'api-exchange',
      alt: 'Two LEGO sets connected to exchange parts',
      intro: 'Imagine two LEGO sets: a car and a robot. To make them work together, you need to understand how their parts connect and how information is exchanged.',
    },
    {
      number: '02',
      title: 'Oracle Global11',
      url: 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/',
      repoUrl: 'https://github.com/ekatmoz88-alt/global11-demo-data-platform',
      subtitle: 'Sorting out a large box of LEGO',
      illustration: 'data-organizer',
      alt: 'LEGO bricks sorted in an organizer',
      intro: 'A large collection of pieces needs to be sorted and organized: identify what is available, what each piece is for, and how the pieces relate.',
    },
    {
      number: '03',
      title: 'Specialized Application Software / Automated Workstation',
      url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      subtitle: 'Unified software architecture and data exchange',
      illustration: 'territory-city',
      alt: 'Unified software system with interconnected functional layers',
      intro: 'Analysis of a unified software system covering stationary, mobile, and gateway components, database structures, and inter-module data exchange rules.',
    },
    {
      number: '04',
      title: 'Architecture Case Studies',
      subtitle: 'Studying completed structures',
      illustration: 'architecture-models',
      alt: 'Several LEGO architecture models',
      intro: 'Several completed LEGO models — a house, a bridge, a car and a tower. Each can be examined to understand its structure and design principles.',
    },
    {
      number: '05',
      title: 'Network Schedule & Technical Documentation',
      url: 'https://ekatmoz88-alt.github.io/network-schedule-docs/',
      repoUrl: 'https://github.com/ekatmoz88-alt/network-schedule-docs',
      subtitle: 'Build a network. Connect the computers. Deliver the messages.',
      illustration: 'network',
      alt: 'LEGO network: nodes connected through channels to a central switch, with packets in transit',
      intro: 'Imagine a LEGO city where computers are little houses, cables are roads, and messages are tiny cars. I show how to connect the parts of the network and guide messages so they reach the right place without getting in each other’s way.',
    },
    {
      number: '06',
      title: 'QuietGridLabs C4 Editor',
      url: 'https://ekatmoz88-alt.github.io/quietgridlabs-c4-editor/',
      repoUrl: 'https://github.com/ekatmoz88-alt/quietgridlabs-c4-editor',
      subtitle: 'How ducklings help visualize system relationships',
      illustration: 'ducks',
      alt: 'Yellow LEGO ducklings connected by lines and arrows that show architecture relationships',
      intro: 'Imagine each duckling as one part of a system. Each has its own role, but the parts are connected: one passes information to another, and together they perform a larger task.',
    },
    {
      number: '07',
      title: 'UMMS SOAP Reference',
      url: 'https://umms-soap-reference.vercel.app/',
      repoUrl: 'https://github.com/ekatmoz88-alt/territory-descriptor-unified',
      subtitle: 'Understanding a legacy SOAP interface',
      illustration: 'api-exchange',
      alt: 'Diagram of data exchange between a SOAP client and service',
      intro: 'I investigate the legacy UMMS .NET SOAP client proxy, map its available operations, and document the findings in a focused reference catalogue.',
    },
    {
      number: '08',
      title: 'Agentic AI Workbench',
      repoUrl: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench',
      subtitle: 'How to build a LEGO team of robots that work together',
      illustration: 'agent-workbench',
      alt: 'LEGO blocks representing Analyst, Architect, Developer, Technical Writer and QA agents',
      intro: 'In a LEGO workshop, each robot handles one part of the job. Agentic AI Workbench coordinates five specialist agents that analyze a task, design a solution, prepare an implementation plan, write documentation and review the result.',
    },
    {
      number: '09',
      title: 'Film Optics Analyzer',
      url: 'https://github.com/ekatmoz88-alt/film-optics-analyzer/releases/tag/v1.0.0',
      repoUrl: 'https://github.com/ekatmoz88-alt/film-optics-analyzer',
      urlLabel: 'Download app (v1.0.0)',
      subtitle: 'Optical analysis of multilayer thin films',
      illustration: 'optics',
      alt: 'Light passing through several thin optical layers',
      intro: 'A free, open-source Python application (MIT) for calculating the optical properties of multilayer thin-film structures. The project includes FilmMgr file support and a desktop graphical application.',
    },
    {
      number: '10',
      title: 'AI Claim Verification',
      repoUrl: 'https://github.com/ekatmoz88-alt/ai-claim-verification',
      subtitle: 'Verification of AI-generated technical claims',
      illustration: 'claim-verification',
      alt: 'LEGO diagram: an AI claim is checked against code, configuration and CI before publication',
      intro: 'A tool for checking technical claims generated by AI and evaluating whether project source materials provide enough supporting evidence.',
      status: 'Verification tool · GitHub repository',
    }
  ],
};

const COPY = {
  ru: {
    eyebrow: 'ПОРТФОЛИО · ИССЛЕДОВАНИЕ · ПРОВЕРКА ДОКУМЕНТАЦИИ',
    title: 'Исследую системы. Проверяю документацию и схемы.',
    intro: 'Настраиваю инструкции для ИИ-агентов, исследую исходный код и проверяю созданную ИИ документацию и схемы на соответствие реальной логике программ.',
    section: 'Практические проекты',

    note: 'В карточках — содержание проектов и выполненные технические задачи. Для API и Film Optics есть браузерные демо; для AI Claim Verification — интерактивная схема JSON-данных.',
    closingTitle: 'Подход к работе',
    closing: 'Поставить задачу → исследовать исходные материалы → проверить логику и связи → сопоставить результат с фактами → исправить ошибки → задокументировать подтверждённый результат.',
  },
  en: {
    eyebrow: 'PORTFOLIO · SYSTEMS ANALYSIS · TECHNICAL WRITING',
    title: 'I investigate systems and explain how they work.',
    intro: 'I analyze software, APIs, integrations and databases. I examine component relationships, reconstruct missing documentation and turn technical information into clear diagrams and instructions.',
    section: '10 projects — one approach',

    note: 'LEGO is a visual metaphor. The descriptions below reflect the actual project work. API and Film Optics include browser demos; AI Claim Verification includes an interactive JSON schema view.',
    closingTitle: 'What connects these projects',
    closing: 'Identify system elements → understand each element’s purpose → map relationships → verify behavior → document the result. I investigate how systems are built, analyze their components and connections, verify how they work and create documentation that helps other specialists understand, maintain and extend the software.',
  },
};

function OrdersApiDemo({ language, onClose }) {
  const ru = language === 'ru';
  const initialRows = [
    { id: 'ORD-1001', customer_id: 'CUS-021', status: 'paid', currency: 'USD', total_cents: 12500, created_at: '2026-12-01' },
    { id: 'ORD-1002', customer_id: 'CUS-014', status: 'shipped', currency: 'USD', total_cents: 8400, created_at: '2026-12-02' },
    { id: 'ORD-1003', customer_id: 'CUS-021', status: 'pending', currency: 'USD', total_cents: 19900, created_at: '2026-12-03' },
    { id: 'ORD-1004', customer_id: 'CUS-008', status: 'delivered', currency: 'USD', total_cents: 5600, created_at: '2026-12-04' },
  ];
  const [rows, setRows] = useState(initialRows);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(null);
  const [newOrder, setNewOrder] = useState({ customer_id: '', total_cents: '', status: 'pending' });
  const [activeTab, setActiveTab] = useState('data');
  const columns = rows.length ? Object.keys(rows[0]) : ['id', 'customer_id', 'status', 'currency', 'total_cents', 'created_at'];
  const total = rows.reduce((sum, row) => sum + Number(row.total_cents || 0), 0);
  const maxAmount = Math.max(1, ...rows.map((row) => Number(row.total_cents || 0)));
  const labels = {
    title: ru ? 'Интерактивная лаборатория Orders API' : 'Orders API interactive lab',
    note: ru ? 'Демонстрационные данные в браузере. Изменения не отправляются на реальный сервер.' : 'Browser-only sample data. Changes are not sent to a live server.',
    data: ru ? 'Данные' : 'Data', schema: ru ? 'Схема' : 'Schema', chart: ru ? 'График' : 'Chart',
    add: ru ? 'Добавить заказ' : 'Add order', save: ru ? 'Сохранить' : 'Save', cancel: ru ? 'Отмена' : 'Cancel',
    edit: ru ? 'Изменить' : 'Edit', remove: ru ? 'Удалить' : 'Delete', customer: ru ? 'ID клиента' : 'Customer ID',
    amount: ru ? 'Сумма, центы' : 'Total, cents', status: ru ? 'Статус' : 'Status',
    orders: ru ? 'Заказов' : 'Orders', sum: ru ? 'Общая сумма' : 'Total amount',
    empty: ru ? 'Пока нет строк. Добавьте первый заказ.' : 'No rows yet. Add the first order.',
    relation: ru ? 'Связи по контракту OpenAPI' : 'Relationships from the OpenAPI contract',
    close: ru ? 'Закрыть панель' : 'Close panel',
  };
  const money = (value) => `${(Number(value || 0) / 100).toFixed(2)} USD`;
  const startEdit = (row) => { setEditingId(row.id); setDraft({ ...row }); };
  const saveEdit = () => {
    if (!draft || !String(draft.customer_id).trim() || Number(draft.total_cents) < 0 || !Number.isFinite(Number(draft.total_cents))) return;
    setRows((current) => current.map((row) => row.id === editingId ? { ...draft, total_cents: Number(draft.total_cents) } : row));
    setEditingId(null); setDraft(null);
  };
  const addOrder = () => {
    if (!newOrder.customer_id.trim() || newOrder.total_cents === '' || Number(newOrder.total_cents) < 0 || !Number.isFinite(Number(newOrder.total_cents))) return;
    const nextId = `ORD-${1001 + rows.length + Math.floor(Math.random() * 9000)}`;
    setRows((current) => [...current, { id: nextId, customer_id: newOrder.customer_id.trim(), status: newOrder.status, currency: 'USD', total_cents: Number(newOrder.total_cents), created_at: new Date().toISOString().slice(0, 10) }]);
    setNewOrder({ customer_id: '', total_cents: '', status: 'pending' });
  };

  return (
    <section className="orders-lab" aria-label={labels.title}>
      <style>{`
        .orders-lab{margin:22px 0;padding:22px;border:1px solid #91a8bd;border-radius:16px;background:#101b2a;color:#edf4fb;box-shadow:0 12px 32px #07111f22}
        .orders-lab *{box-sizing:border-box}.orders-lab-head{display:flex;justify-content:space-between;gap:14px;align-items:flex-start;flex-wrap:wrap}
        .orders-lab h3{margin:0 0 7px;font-size:1.25rem}.orders-lab p{margin:0;color:#b8c9d9}.orders-lab small{color:#b8c9d9}
        .orders-lab button,.orders-lab input,.orders-lab select{font:inherit}.orders-lab button{border:1px solid #59738d;border-radius:8px;padding:8px 11px;background:#1d344b;color:#f5f8fc;cursor:pointer}
        .orders-lab button:hover{background:#2b4a67}.orders-lab button:disabled{opacity:.45;cursor:not-allowed}
        .orders-tabs{display:flex;gap:8px;margin:18px 0;flex-wrap:wrap}.orders-tabs button[aria-pressed=true]{background:#e5b84b;color:#182433;border-color:#e5b84b;font-weight:700}
        .orders-table-wrap{overflow:auto}.orders-lab table{width:100%;border-collapse:collapse;min-width:720px;font-size:.88rem}.orders-lab th,.orders-lab td{padding:9px 10px;text-align:left;border-bottom:1px solid #30445a;white-space:nowrap}
        .orders-lab th{color:#b9d1e6;font-weight:700}.orders-lab input,.orders-lab select{width:100%;min-width:90px;padding:7px;border:1px solid #526b83;border-radius:7px;background:#0b1521;color:#f3f7fb}
        .orders-actions{display:flex;gap:6px}.orders-add{display:grid;grid-template-columns:repeat(4,minmax(120px,1fr)) auto;gap:9px;align-items:end;margin-top:16px}
        .orders-add label{display:grid;gap:5px;font-size:.78rem;color:#c5d5e4}.orders-metrics{display:flex;gap:10px;flex-wrap:wrap;margin:15px 0}.orders-metric{padding:10px 13px;border:1px solid #334d66;border-radius:10px;background:#17283a}.orders-metric strong{display:block;font-size:1.05rem;color:#f4c65e}
        .orders-bars{display:grid;gap:10px;margin-top:16px}.orders-bar-row{display:grid;grid-template-columns:100px 1fr 100px;gap:10px;align-items:center;font-size:.85rem}.orders-bar-track{height:16px;background:#263a4e;border-radius:20px;overflow:hidden}.orders-bar-fill{height:100%;background:linear-gradient(90deg,#4ba6a0,#edc05a);border-radius:20px;min-width:2px}
        .orders-schema{display:grid;grid-template-columns:repeat(3,minmax(160px,1fr));gap:12px;margin-top:14px}.orders-entity{padding:13px;border:1px solid #49637d;border-radius:10px;background:#17283a}.orders-entity h4{margin:0 0 9px;color:#f3c65e}.orders-entity div{padding:4px 0;border-bottom:1px solid #2d4359;font-size:.82rem}.orders-entity div:last-child{border:0}.orders-relation{margin-top:13px;padding:12px;border-left:3px solid #e5b84b;background:#17283a;color:#dce8f3}
        @media(max-width:760px){.orders-add{grid-template-columns:1fr 1fr}.orders-schema{grid-template-columns:1fr}.orders-bar-row{grid-template-columns:75px 1fr 80px}}
      `}</style>
      <div className="orders-lab-head">
        <div><h3>{labels.title}</h3><p>{labels.note}</p></div>
        <button type="button" onClick={onClose}>{labels.close} ×</button>
      </div>
      <div className="orders-metrics">
        <div className="orders-metric"><small>{labels.orders}</small><strong>{rows.length}</strong></div>
        <div className="orders-metric"><small>{labels.sum}</small><strong>{money(total)}</strong></div>
      </div>
      <div className="orders-tabs">
        <button type="button" aria-pressed={activeTab === 'data'} onClick={() => setActiveTab('data')}>{labels.data}</button>
        <button type="button" aria-pressed={activeTab === 'chart'} onClick={() => setActiveTab('chart')}>{labels.chart}</button>
        <button type="button" aria-pressed={activeTab === 'schema'} onClick={() => setActiveTab('schema')}>{labels.schema}</button>
      </div>
      {activeTab === 'data' && <>
        {rows.length === 0 ? <p>{labels.empty}</p> : <div className="orders-table-wrap"><table><thead><tr>{columns.map((column) => <th key={column}>{column}</th>)}<th>{ru ? 'Действия' : 'Actions'}</th></tr></thead><tbody>
          {rows.map((row) => <tr key={row.id}>{columns.map((column) => <td key={column}>{editingId === row.id && ['customer_id','status','total_cents'].includes(column) ? (
            column === 'status' ? <select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value })}><option value="pending">pending</option><option value="paid">paid</option><option value="shipped">shipped</option><option value="delivered">delivered</option><option value="cancelled">cancelled</option></select> :
            <input aria-label={column} type={column === 'total_cents' ? 'number' : 'text'} min="0" value={draft[column]} onChange={(e) => setDraft({ ...draft, [column]: e.target.value })}/>
          ) : column === 'total_cents' ? money(row[column]) : row[column]}</td>)}<td><div className="orders-actions">{editingId === row.id ? <><button type="button" onClick={saveEdit}>{labels.save}</button><button type="button" onClick={() => {setEditingId(null);setDraft(null)}}>{labels.cancel}</button></> : <><button type="button" onClick={() => startEdit(row)}>{labels.edit}</button><button type="button" onClick={() => setRows((current) => current.filter((item) => item.id !== row.id))}>{labels.remove}</button></>}</div></td></tr>)}
        </tbody></table></div>}
        <div className="orders-add">
          <label>{labels.customer}<input value={newOrder.customer_id} onChange={(e) => setNewOrder({ ...newOrder, customer_id: e.target.value })} placeholder="CUS-025"/></label>
          <label>{labels.amount}<input type="number" min="0" value={newOrder.total_cents} onChange={(e) => setNewOrder({ ...newOrder, total_cents: e.target.value })} placeholder="12500"/></label>
          <label>{labels.status}<select value={newOrder.status} onChange={(e) => setNewOrder({ ...newOrder, status: e.target.value })}><option value="pending">pending</option><option value="paid">paid</option><option value="shipped">shipped</option><option value="delivered">delivered</option><option value="cancelled">cancelled</option></select></label>
          <button type="button" onClick={addOrder} disabled={!newOrder.customer_id.trim() || newOrder.total_cents === '' || Number(newOrder.total_cents) < 0}>{labels.add} +</button>
        </div>
      </>}
      {activeTab === 'chart' && <div className="orders-bars">{rows.map((row) => <div className="orders-bar-row" key={row.id}><span>{row.id}</span><div className="orders-bar-track"><div className="orders-bar-fill" style={{ width: `${Math.max(1, Number(row.total_cents || 0) / maxAmount * 100)}%` }}/></div><strong>{money(row.total_cents)}</strong></div>)}</div>}
      {activeTab === 'schema' && <>
        <div className="orders-schema">
          <div className="orders-entity"><h4>ORDERS</h4>{['id · string · PK','customer_id · string · FK','status · enum','currency · string','total_cents · integer','items · array','created_at · date-time','updated_at · date-time'].map((field) => <div key={field}>{field}</div>)}</div>
          <div className="orders-entity"><h4>CUSTOMERS</h4><div>id · string · PK</div><div>name · string</div><div>email · string</div></div>
          <div className="orders-entity"><h4>PRODUCTS</h4><div>id · string · PK</div><div>sku · string</div><div>name · string</div><div>price_cents · integer</div><div>stock · integer</div></div>
        </div>
        <div className="orders-relation">{labels.relation}: <strong>ORDERS.customer_id → CUSTOMERS.id</strong>; <strong>ORDERS.items[].product_id → PRODUCTS.id</strong>. {ru ? 'Поля и связи взяты из примера OpenAPI; это не схема Oracle Global11.' : 'Fields and relationships follow the sample OpenAPI contract; this is not the Oracle Global11 schema.'}</div>
      </>}
    </section>
  );
}

function FilmOpticsBrowserDemo({ language, onClose }) {
  const ru = language === 'ru';
  const [filmIndex, setFilmIndex] = useState(1.46);
  const [substrateIndex, setSubstrateIndex] = useState(1.52);
  const [thicknessNm, setThicknessNm] = useState(110);
  const [wavelengthNm, setWavelengthNm] = useState(550);
  const [range, setRange] = useState('visible');
  const calculate = (lambdaNm) => {
    const n0 = 1.0;
    const n1 = Number(filmIndex);
    const ns = Number(substrateIndex);
    const d = Number(thicknessNm) / 1000;
    const lambda = Number(lambdaNm) / 1000;
    const phase = 2 * Math.PI * n1 * d / lambda;
    const c = Math.cos(phase);
    const si = Math.sin(phase);
    const denominator = ((n0 + ns) * c) ** 2 + ((ns / n1 + n1) * si) ** 2;
    const reflectance = (((n0 - ns) * c) ** 2 + ((n1 - ns / n1) * si) ** 2) / denominator;
    const transmittance = (4 * n0 * ns) / denominator;
    return { reflectance: reflectance * 100, transmittance: transmittance * 100 };
  };
  const current = calculate(wavelengthNm);
  const points = Array.from({ length: 41 }, (_, i) => {
    const lambda = range === 'visible' ? 380 + i * 10 : 400 + i * 15;
    return { lambda, ...calculate(lambda) };
  });
  const pathFor = (key) => points.map((point, i) => `${i === 0 ? 'M' : 'L'} ${30 + i * 12} ${150 - Math.min(100, point[key])}`).join(' ');
  const labels = {
    title: ru ? 'Film Optics Analyzer · браузерное демо' : 'Film Optics Analyzer · browser demo',
    note: ru ? 'Упрощённая проверка: один непоглощающий слой, нормальное падение света, действительные показатели преломления. Это не полная замена Python-программы.' : 'Simplified check: one non-absorbing layer, normal incidence, real refractive indices. This is not a full replacement for the Python application.',
    layer: ru ? 'Показатель слоя n₁' : 'Layer refractive index n₁', substrate: ru ? 'Показатель подложки nₛ' : 'Substrate refractive index nₛ',
    thickness: ru ? 'Толщина слоя, нм' : 'Layer thickness, nm', wavelength: ru ? 'Длина волны, нм' : 'Wavelength, nm',
    reflectance: ru ? 'Отражение R' : 'Reflectance R', transmittance: ru ? 'Пропускание T' : 'Transmittance T',
    spectrum: ru ? 'Спектр R и T' : 'R and T spectrum', visible: ru ? 'Видимый диапазон' : 'Visible range', extended: ru ? 'Расширенный диапазон' : 'Extended range', close: ru ? 'Закрыть' : 'Close',
    model: ru ? 'Модель расчёта' : 'Calculation model',
  };
  return (
    <section className="film-browser-lab" aria-label={labels.title}>
      <style>{`
        .film-browser-lab{margin:22px 0;padding:22px;border:1px solid #91a8bd;border-radius:16px;background:#101b2a;color:#edf4fb;box-shadow:0 12px 32px #07111f22}
        .film-browser-lab *{box-sizing:border-box}.film-browser-head{display:flex;justify-content:space-between;gap:14px;align-items:flex-start;flex-wrap:wrap}.film-browser-lab h3{margin:0 0 7px;font-size:1.2rem}.film-browser-lab p,.film-browser-lab small{color:#b8c9d9}.film-browser-lab button{font:inherit;border:1px solid #59738d;border-radius:8px;padding:8px 11px;background:#1d344b;color:#f5f8fc;cursor:pointer}.film-browser-lab button[aria-pressed=true]{background:#e5b84b;color:#182433;font-weight:700}
        .film-browser-controls{display:grid;grid-template-columns:repeat(4,minmax(120px,1fr));gap:12px;margin:18px 0}.film-browser-controls label{display:grid;gap:6px;color:#c5d5e4;font-size:.82rem}.film-browser-controls input{width:100%;accent-color:#e5b84b}.film-browser-value{color:#fff;font-weight:700}.film-browser-metrics{display:flex;gap:10px;flex-wrap:wrap}.film-browser-metric{padding:10px 13px;border:1px solid #334d66;border-radius:10px;background:#17283a}.film-browser-metric strong{display:block;color:#f4c65e;font-size:1.15rem}.film-browser-chart{width:100%;height:auto;margin-top:12px;background:#132235;border:1px solid #334d66;border-radius:12px}.film-browser-legend{display:flex;gap:18px;flex-wrap:wrap;color:#c5d5e4;font-size:.85rem}.film-browser-legend span:before{content:'';display:inline-block;width:18px;height:3px;margin:0 7px 3px 0;background:#f4c65e}.film-browser-legend span:last-child:before{background:#59b7b0}
        @media(max-width:760px){.film-browser-controls{grid-template-columns:1fr 1fr}}
      `}</style>
      <div className="film-browser-head"><div><h3>{labels.title}</h3><p>{labels.note}</p></div><button type="button" onClick={onClose}>{labels.close} ×</button></div>
      <div className="film-browser-controls">
        <label>{labels.layer}<span className="film-browser-value">{filmIndex.toFixed(2)}</span><input type="range" min="1.1" max="3" step="0.01" value={filmIndex} onChange={(e) => setFilmIndex(Number(e.target.value))}/></label>
        <label>{labels.substrate}<span className="film-browser-value">{substrateIndex.toFixed(2)}</span><input type="range" min="1.1" max="3" step="0.01" value={substrateIndex} onChange={(e) => setSubstrateIndex(Number(e.target.value))}/></label>
        <label>{labels.thickness}<span className="film-browser-value">{thicknessNm} nm</span><input type="range" min="10" max="500" step="1" value={thicknessNm} onChange={(e) => setThicknessNm(Number(e.target.value))}/></label>
        <label>{labels.wavelength}<span className="film-browser-value">{wavelengthNm} nm</span><input type="range" min="380" max="1000" step="1" value={wavelengthNm} onChange={(e) => setWavelengthNm(Number(e.target.value))}/></label>
      </div>
      <div className="film-browser-metrics"><div className="film-browser-metric"><small>{labels.reflectance}</small><strong>{current.reflectance.toFixed(2)}%</strong></div><div className="film-browser-metric"><small>{labels.transmittance}</small><strong>{current.transmittance.toFixed(2)}%</strong></div></div>
      <div style={{display:'flex',justifyContent:'space-between',gap:10,alignItems:'center',flexWrap:'wrap',marginTop:18}}><strong>{labels.spectrum}</strong><div style={{display:'flex',gap:7}}><button type="button" aria-pressed={range==='visible'} onClick={() => setRange('visible')}>{labels.visible}</button><button type="button" aria-pressed={range==='extended'} onClick={() => setRange('extended')}>{labels.extended}</button></div></div>
      <svg className="film-browser-chart" viewBox="0 0 560 180" role="img" aria-label={labels.spectrum}>
        {[0,25,50,75,100].map((v) => <g key={v}><line x1="30" x2="522" y1={150-v} y2={150-v} stroke="#31485e" strokeDasharray="3 5"/><text x="22" y={154-v} textAnchor="end" fill="#b8c9d9" fontSize="9">{v}</text></g>)}
        <path d={pathFor('reflectance')} fill="none" stroke="#f4c65e" strokeWidth="2.5"/><path d={pathFor('transmittance')} fill="none" stroke="#59b7b0" strokeWidth="2.5"/>
        <text x="30" y="170" fill="#b8c9d9" fontSize="9">{points[0].lambda} nm</text><text x="522" y="170" textAnchor="end" fill="#b8c9d9" fontSize="9">{points[points.length-1].lambda} nm</text>
        <circle cx={30 + Math.max(0, Math.min(40, Math.round((wavelengthNm-(range==='visible'?380:400))/(range==='visible'?10:15))))*12} cy={150-current.reflectance} r="4" fill="#f4c65e"/>
      </svg>
      <div className="film-browser-legend" style={{marginTop:8}}><span>{labels.reflectance}</span><span>{labels.transmittance}</span></div>
      <small style={{display:'block',marginTop:12}}>{labels.model}: transfer-matrix calculation for a single dielectric layer at normal incidence.</small>
    </section>
  );
}

function ClaimSchemaBrowserDemo({ language, onClose }) {
  const ru = language === 'ru';
  const [showOptional, setShowOptional] = useState(true);
  const [selected, setSelected] = useState('evidence');
  const fields = [
    { id:'claim_id', type:'string', required:true, description:ru?'Уникальный идентификатор утверждения.':'Unique claim identifier.' },
    { id:'claim', type:'string', required:true, description:ru?'Текст проверяемого утверждения.':'Text of the claim being checked.' },
    { id:'claim_type', type:'enum', required:true, description:'fact · assessment · interpretation · hypothesis · recommendation' },
    { id:'proposed_status', type:'enum', required:true, description:'confirmed · refuted · unconfirmed' },
    { id:'evidence[]', type:'array<object>', required:true, description:ru?'Массив доказательств со ссылками на источники и точные фрагменты.':'Evidence array with source locations and exact quoted fragments.' },
    { id:'verification', type:'object', required:true, description:ru?'Результат проверки и метод её выполнения.':'Check result and verification method.' },
    { id:'unknown[]', type:'array<object>', required:true, description:ru?'Вопросы, которые остались без ответа, и причины.':'Unresolved questions and reasons.' },
    { id:'confidence', type:'number', required:false, description:ru?'Необязательная оценка уверенности от 0 до 1.':'Optional confidence value from 0 to 1.' },
    { id:'rationale', type:'string', required:false, description:ru?'Пояснение к предложенному статусу.':'Explanation for the proposed status.' },
    { id:'reviewer', type:'string', required:false, description:ru?'Кто проверил запись.':'Who reviewed the record.' },
  ];
  const visible = fields.filter((field) => showOptional || field.required);
  const active = fields.find((field) => field.id === selected) || fields[0];
  const labels = { title:ru?'ACV · интерактивная схема данных':'ACV · interactive data schema', note:ru?'Структура построена по claim.schema.json из репозитория. Выбирай поле, чтобы посмотреть его тип и назначение.':'Structure follows claim.schema.json in the repository. Select a field to inspect its type and purpose.', required:ru?'Обязательные поля':'Required fields', all:ru?'Показать все поля':'Show all fields', details:ru?'Описание поля':'Field details', close:ru?'Закрыть':'Close', requiredMark:ru?'Обязательное':'Required', optionalMark:ru?'Необязательное':'Optional', nested:ru?'Вложенные объекты':'Nested objects'};
  return (
    <section className="claim-schema-lab" aria-label={labels.title}>
      <style>{`
        .claim-schema-lab{margin:22px 0;padding:22px;border:1px solid #91a8bd;border-radius:16px;background:#101b2a;color:#edf4fb;box-shadow:0 12px 32px #07111f22}.claim-schema-lab *{box-sizing:border-box}.claim-schema-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap}.claim-schema-lab h3{margin:0 0 7px;font-size:1.2rem}.claim-schema-lab p,.claim-schema-lab small{color:#b8c9d9}.claim-schema-lab button{font:inherit;border:1px solid #59738d;border-radius:8px;padding:8px 11px;background:#1d344b;color:#f5f8fc;cursor:pointer}.claim-schema-lab button[aria-pressed=true]{background:#e5b84b;color:#182433;font-weight:700}.claim-schema-controls{display:flex;gap:8px;flex-wrap:wrap;margin:17px 0}.claim-schema-layout{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(220px,.8fr);gap:14px}.claim-schema-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.claim-schema-field{display:flex;justify-content:space-between;gap:10px;text-align:left;align-items:center}.claim-schema-field[aria-pressed=true]{border-color:#e5b84b;background:#31465a}.claim-schema-field small{font-size:.72rem}.claim-schema-detail{padding:15px;border:1px solid #49637d;border-radius:10px;background:#17283a}.claim-schema-detail h4{margin:0 0 8px;color:#f3c65e}.claim-schema-nested{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:15px}.claim-schema-nested div{padding:12px;border:1px solid #49637d;border-radius:9px;background:#17283a}.claim-schema-nested strong{display:block;color:#f3c65e;margin-bottom:5px}@media(max-width:760px){.claim-schema-layout{grid-template-columns:1fr}.claim-schema-fields{grid-template-columns:1fr}.claim-schema-nested{grid-template-columns:1fr}}
      `}</style>
      <div className="claim-schema-head"><div><h3>{labels.title}</h3><p>{labels.note}</p></div><button type="button" onClick={onClose}>{labels.close} ×</button></div>
      <div className="claim-schema-controls"><button type="button" aria-pressed={!showOptional} onClick={() => setShowOptional(false)}>{labels.required}</button><button type="button" aria-pressed={showOptional} onClick={() => setShowOptional(true)}>{labels.all}</button><small>{visible.length} / {fields.length} {ru?'полей показано':'fields shown'}</small></div>
      <div className="claim-schema-layout"><div className="claim-schema-fields">{visible.map((field) => <button className="claim-schema-field" key={field.id} type="button" aria-pressed={selected===field.id} onClick={() => setSelected(field.id)}><span><strong>{field.id}</strong><br/><small>{field.type}</small></span><small>{field.required?labels.requiredMark:labels.optionalMark}</small></button>)}</div><aside className="claim-schema-detail"><h4>{labels.details}: {active.id}</h4><p><strong>{active.type}</strong></p><p>{active.description}</p><small>{active.required?labels.requiredMark:labels.optionalMark}</small></aside></div>
      <div className="claim-schema-nested"><div><strong>evidence[]</strong><small>evidence_id · type · strength · direct · polarity · quoted_text · location</small></div><div><strong>verification</strong><small>check_result · method · command · run_id</small></div><div><strong>unknown[]</strong><small>topic · reason · unavailable_source · next_step</small></div></div>
      <small style={{display:'block',marginTop:12}}>{ru?'Это просмотр структуры JSON Schema, а не физическая SQL-таблица.':'This is a JSON Schema structure viewer, not a physical SQL table.'}</small>
    </section>
  );
}

export default function PortfolioShowcase() {
  const [language, setLanguage] = useState('ru');
  const [showOrdersDemo, setShowOrdersDemo] = useState(false);
  const [showFilmDemo, setShowFilmDemo] = useState(false);
  const [showClaimSchema, setShowClaimSchema] = useState(false);
  const copy = COPY[language];

  return (
    <section className="lego-portfolio" aria-labelledby="lego-portfolio-title">
      <div className="lego-portfolio-heading">
        <div>
          <p className="lego-eyebrow">{copy.eyebrow}</p>
          <h2 id="lego-portfolio-title">{copy.title}</h2>
          <p className="lego-intro">{copy.intro}</p>
        </div>
        <div className="lego-language-switch" aria-label="Portfolio language">
          <button
            type="button"
            onClick={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
            aria-label={language === 'ru' ? 'Switch to English' : 'Переключить на русский'}
          >
            {language === 'ru' ? 'RU / EN' : 'EN / RU'}
          </button>
        </div>
      </div>

      <div className="lego-section-title">
        <h3>{copy.section}</h3>
        <p>{copy.note}</p>
      </div>

      <div className="lego-project-grid">
        {PROJECTS[language].map((project) => (
          <article
            className={project.action ? 'lego-project-card is-action' : project.url ? 'lego-project-card' : 'lego-project-card is-concept'}
            key={project.number}
            tabIndex={project.url ? 0 : -1}
            role={project.url ? 'link' : undefined}
            aria-label={project.url ? `Open live project: ${project.title}` : project.title}

            onClick={(event) => {
              if (!project.url || event.target.closest('a, button')) return;
              window.open(project.url, '_blank', 'noopener,noreferrer');
            }}
            onKeyDown={(event) => {
              if (!project.url || event.target !== event.currentTarget) return;
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                window.open(project.url, '_blank', 'noopener,noreferrer');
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
              ) : project.illustration === 'claim-verification' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#eef3f8"/>
                  <g stroke="#34495e" strokeWidth="3">
                    <rect x="205" y="28" width="230" height="72" rx="12" fill="#394f83"/>
                    <rect x="225" y="15" width="42" height="18" rx="7" fill="#6f86bd"/><rect x="373" y="15" width="42" height="18" rx="7" fill="#6f86bd"/>
                    <text x="320" y="72" textAnchor="middle" fill="#fff" stroke="none" fontSize="18" fontWeight="900">AI CLAIM</text>
                    <path d="M320 100 V145 M110 145 H530 M110 145 V190 M320 145 V190 M530 145 V190" fill="none" stroke="#546e7a" strokeWidth="7" strokeLinecap="round"/>
                    <g transform="translate(30 190)">
                      <rect width="160" height="92" rx="10" fill="#287c69"/><rect x="15" y="-12" width="34" height="17" rx="6" fill="#59aa91"/><rect x="111" y="-12" width="34" height="17" rx="6" fill="#59aa91"/>
                      <text x="80" y="52" textAnchor="middle" fill="#fff" stroke="none" fontSize="17" fontWeight="900">SOURCE</text>
                      <text x="80" y="73" textAnchor="middle" fill="#e1f3ed" stroke="none" fontSize="11">CODE</text>
                    </g>
                    <g transform="translate(240 190)">
                      <rect width="160" height="92" rx="10" fill="#d69a2d"/><rect x="15" y="-12" width="34" height="17" rx="6" fill="#efc45d"/><rect x="111" y="-12" width="34" height="17" rx="6" fill="#efc45d"/>
                      <text x="80" y="52" textAnchor="middle" fill="#382b12" stroke="none" fontSize="16" fontWeight="900">CONFIG</text>
                      <text x="80" y="73" textAnchor="middle" fill="#382b12" stroke="none" fontSize="11">EVIDENCE</text>
                    </g>
                    <g transform="translate(450 190)">
                      <rect width="160" height="92" rx="10" fill="#6c5a9e"/><rect x="15" y="-12" width="34" height="17" rx="6" fill="#9787c2"/><rect x="111" y="-12" width="34" height="17" rx="6" fill="#9787c2"/>
                      <text x="80" y="52" textAnchor="middle" fill="#fff" stroke="none" fontSize="17" fontWeight="900">CI</text>
                      <text x="80" y="73" textAnchor="middle" fill="#eee9fa" stroke="none" fontSize="11">RESULTS</text>
                    </g>
                    <path d="M110 282 V310 H530 V282 M320 310 V326" fill="none" stroke="#546e7a" strokeWidth="7" strokeLinecap="round"/>
                    <rect x="205" y="326" width="230" height="27" rx="8" fill="#263f75" stroke="#34495e"/>
                    <text x="320" y="345" textAnchor="middle" fill="#fff" stroke="none" fontSize="12" fontWeight="900">PUBLICATION GATE</text>
                  </g>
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
              ) : project.illustration === 'territory-city' ? (
                <svg className="lego-network-illustration" viewBox="0 0 640 360" role="img" aria-label={project.alt}>
                  <rect width="640" height="360" fill="#e2f1e9"/>
                  <rect x="0" y="278" width="640" height="82" fill="#78909c"/>
                  <rect x="90" y="54" width="460" height="205" rx="18" fill="#2d6a4f" stroke="#1b4332" strokeWidth="4"/>
                  <text x="320" y="91" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="900">
                    {language === 'ru' ? 'ЕДИНЫЙ ПРОГРАММНЫЙ КОМПЛЕКС' : 'UNIFIED SOFTWARE SYSTEM'}
                  </text>
                  <path d="M320 108 V132 M180 132 H460 M180 132 V151 M320 132 V151 M460 132 V151" fill="none" stroke="#d8f3dc" strokeWidth="5" strokeLinecap="round"/>
                  <g stroke="#1b4332" strokeWidth="2">
                    <rect x="112" y="151" width="136" height="78" rx="9" fill="#40916c"/>
                    <rect x="252" y="151" width="136" height="78" rx="9" fill="#287c69"/>
                    <rect x="392" y="151" width="136" height="78" rx="9" fill="#1d6b55"/>
                  </g>
                  <g fill="#fff" textAnchor="middle" fontSize="13" fontWeight="900">
                    <text x="180" y="184">{language === 'ru' ? 'СТАЦИОНАРНЫЙ' : 'STATIONARY'}</text>
                    <text x="180" y="204">{language === 'ru' ? 'КОНТУР' : 'CONTOUR'}</text>
                    <text x="320" y="184">{language === 'ru' ? 'МОБИЛЬНЫЙ' : 'MOBILE'}</text>
                    <text x="320" y="204">{language === 'ru' ? 'КОНТУР' : 'CONTOUR'}</text>
                    <text x="460" y="184">{language === 'ru' ? 'ШЛЮЗОВОЙ' : 'GATEWAY'}</text>
                    <text x="460" y="204">{language === 'ru' ? 'КОНТУР' : 'CONTOUR'}</text>
                  </g>
                  <path d="M180 229 V247 H460 V229 M320 247 V278" fill="none" stroke="#f4d35e" strokeWidth="5" strokeLinecap="round"/>
                  <text x="320" y="305" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="900">
                    {language === 'ru' ? 'ОБМЕН ДАННЫМИ МЕЖДУ КОМПОНЕНТАМИ' : 'INTER-COMPONENT DATA EXCHANGE'}
                  </text>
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
              <h4>{project.url ? <a href={project.url} target="_blank" rel="noopener noreferrer">{project.title} ↗</a> : project.title}</h4>
              <h5>{project.subtitle}</h5>
              <p className="lego-project-intro">{project.intro}</p>
              {project.number === '01' && (
                <button
                  type="button"
                  className="lego-project-link"
                  onClick={() => setShowOrdersDemo((open) => !open)}
                  aria-expanded={showOrdersDemo}
                >
                  {showOrdersDemo
                    ? (language === 'ru' ? 'Скрыть интерактивную панель' : 'Hide interactive panel')
                    : (language === 'ru' ? 'Открыть интерактивную панель' : 'Open interactive panel')} ↗
                </button>
              )}
              {project.number === '09' && (
                <button type="button" className="lego-project-link" onClick={() => setShowFilmDemo((open) => !open)} aria-expanded={showFilmDemo}>
                  {showFilmDemo ? (language === 'ru' ? 'Скрыть браузерное демо' : 'Hide browser demo') : (language === 'ru' ? 'Запустить в браузере' : 'Run in browser')} ↗
                </button>
              )}
              {project.number === '10' && (
                <button type="button" className="lego-project-link" onClick={() => setShowClaimSchema((open) => !open)} aria-expanded={showClaimSchema}>
                  {showClaimSchema ? (language === 'ru' ? 'Скрыть схему данных' : 'Hide data schema') : (language === 'ru' ? 'Открыть динамическую схему' : 'Open interactive schema')} ↗
                </button>
              )}
              {project.url ? (
                <a className="lego-project-link" href={project.url} target="_blank" rel="noopener noreferrer">{language === 'ru' ? 'Открыть живой проект' : 'Open live project'} ↗</a>
              ) : project.status ? (
                <span className="lego-project-link lego-project-status">{project.status}</span>
              ) : null}

              {project.repoUrl && (
                <a className="lego-project-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  {language === 'ru' ? 'Репозиторий GitHub' : 'GitHub repository'} ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {showOrdersDemo && <OrdersApiDemo language={language} onClose={() => setShowOrdersDemo(false)} />}
      {showFilmDemo && <FilmOpticsBrowserDemo language={language} onClose={() => setShowFilmDemo(false)} />}
      {showClaimSchema && <ClaimSchemaBrowserDemo language={language} onClose={() => setShowClaimSchema(false)} />}

      <div className="lego-closing">
        <h3>{copy.closingTitle}</h3>
        <p>{copy.closing}</p>
      </div>
    </section>
  );
}
