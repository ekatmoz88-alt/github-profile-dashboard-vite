import { readFileSync } from 'node:fs';
import { URL } from 'node:url';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const showcase = read('src/PortfolioShowcase.jsx') + read('src/data/portfolioProjects.js');
const projectRegistry = read('src/data/portfolioProjects.js');
const app = read('src/App.jsx');
const rolePortfolio = read('src/RolePortfolio.jsx');
const workflow = read('.github/workflows/pages.yml');
const resume = read('public/resume.html');
const architecturePage = read('architecture-case-studies.html');
const auditPage = read('public/portfolio-audit.html');

const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};

const contrastRatio = (foreground, background) => {
  const luminance = (hex) => {
    const channels = hex.match(/[0-9a-f]{2}/gi).map((value) => parseInt(value, 16) / 255);
    const linear = channels.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  };
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
};
const checkStatusContrast = (label, pattern, background) => {
  const foreground = auditPage.match(pattern)?.[1];
  check(Boolean(foreground), `Portfolio Audit is missing the ${label} color rule`);
  if (foreground) {
    check(contrastRatio(foreground, background) >= 4.5,
      `Portfolio Audit ${label} contrast must be at least 4.5:1`);
  }
};

checkStatusContrast('light status', /\.status\{[^}]*color:(#[0-9a-f]{6})/i, '#ffffff');
checkStatusContrast('dark status', /:root\[data-theme="dark"\]\s*\.status\{[^}]*color:(#[0-9a-f]{6})/i, '#24231f');
checkStatusContrast('light archive status', /\.archive\{[^}]*color:(#[0-9a-f]{6})/i, '#ffffff');
checkStatusContrast('dark archive status', /:root\[data-theme="dark"\]\s*\.archive\{[^}]*color:(#[0-9a-f]{6})/i, '#24231f');

const skillLinks = [...resume.matchAll(/<a class="chip chip-link[^"]*" href="#([^"]+)">([^<]+)<\/a>/g)];
const skillTargets = new Set([...resume.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
check(skillLinks.length === 4, 'Resume professional-focus chips must be clickable project links');
for (const [, target] of skillLinks) {
  check(skillTargets.has(target), `Resume skill link has no matching project: #${target}`);
}
for (const [label, target] of [
  ['Проверка выводов ИИ', 'project-ai-claim'],
  ['Техническая документация', 'project-api-docs'],
]) {
  check(
    skillLinks.some(([, href, text]) => href === target && text === label),
    `Resume skill link is missing or points to the wrong project: ${label}`,
  );
}

check(!/https:\/\/:\/\//.test(showcase), 'Malformed GitHub URL remains in PortfolioShowcase.jsx');
check(
  (showcase.match(/title: 'Film Optics Analyzer[^']*'/g) || []).length === 2,
  'Film Optics Analyzer must have both RU and EN showcase cards',
);
check(
  (showcase.match(/\.\/film-optics-analyzer\.html/g) || []).length === 2,
  'Film Optics Analyzer release link must exist in both language versions',
);
check(
  showcase.includes("section: 'Документация отдельно · сервисы отдельно'") &&
  showcase.includes("section: 'Documentation separated from services'"),
  'Showcase section labels must match the current RU and EN portfolio',
);
const englishProjectRegistry = projectRegistry.split('  en: [')[1] || '';
check(!/[А-Яа-яЁё]/.test(englishProjectRegistry),
  'English project registry must not contain Russian-language text');

check(
  (showcase.match(/number: '[0-9]+'/g) || []).length === 18,
  'The showcase must contain exactly nine RU and nine EN project cards',
);
check(
  showcase.includes('portfolio-audit.html') && showcase.includes('Аудит структуры GitHub') && showcase.includes('GitHub repository audit'),
  'Repository audit card must link to portfolio-audit.html in both languages',
);

check(
  (showcase.match(/title: 'Agentic AI Workbench[^']*'/g) || []).length === 2,
  'Agentic AI Workbench showcase cards are missing or duplicated',
);
check(
  showcase.includes("repoUrl: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench'"),
  'Agentic AI Workbench repository link is missing',
);
check(!showcase.includes('project.status'), 'Showcase must not render non-actionable status placeholders');
check(showcase.includes('const destination = project.url || project.repoUrl;'), 'Every project card must use its live URL or repository URL as its click target');
const publicCopy = showcase.replaceAll('https://umms-soap-reference.vercel.app/', '').replaceAll('https://github.com/ekatmoz88-alt/umms-local-stand', '');
check(!publicCopy.includes('ППО «Территория»') && !publicCopy.includes('Дешифратор') && !publicCopy.includes('CORE_*'), 'Public showcase text contains restricted internal system names or table prefixes');
check((projectRegistry.match(/title: 'API Documentation & Integration Analysis'/g) || []).length === 2 &&
  projectRegistry.includes('UMMS SOAP') &&
  projectRegistry.includes("url: 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/'"),
  'UMMS SOAP materials must remain inside the unified API documentation project, not as a duplicate project card');
check(!projectRegistry.includes('Synthetic SOAP Contract Lab') &&
  !projectRegistry.includes('UMMS — SOAP Integration Analysis & Test Stand'),
  'UMMS SOAP must not appear as a separate duplicate showcase project');
check((projectRegistry.match(/title: 'API Documentation & Integration Analysis'/g) || []).length === 2, 'SOAP API reference must use the approved title in both languages');
check(app.includes('<RolePortfolio />'), 'The homepage must render the project portfolio directly');
check(!app.includes('showProjects'), 'The homepage must not hide project cards behind a separate projects route');

const repositoryUrls = [...showcase.matchAll(/repoUrl:\s*'([^']+)'/g)].map((match) => match[1]);
check(repositoryUrls.length > 0, 'No repository links were found in the showcase');
for (const value of repositoryUrls) {
  try {
    const url = new URL(value);
    check(
      url.protocol === 'https:' &&
      url.hostname === 'github.com' &&
      url.pathname.startsWith('/ekatmoz88-alt/'),
      `Unexpected repository URL: ${value}`,
    );
  } catch {
    errors.push(`Invalid repository URL: ${value}`);
  }
}

const liveUrls = [...showcase.matchAll(/\burl:\s*'(https?:\/\/[^']+)'/g)].map((match) => match[1]);
for (const value of liveUrls) {
  try {
    const url = new URL(value);
    check(url.protocol === 'https:', `Project URL must use HTTPS: ${value}`);
  } catch {
    errors.push(`Invalid project URL: ${value}`);
  }
}

check(!app.includes('dbstationary-architecture-docs'), 'Dashboard still lists the unavailable DBStationary repository');
check(showcase.includes("repoUrl: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench'"), 'Agentic AI Workbench showcase card is missing its repository link');
check(showcase.includes('project.repoUrl && (') && showcase.includes("language === 'ru' ? 'GitHub' : 'GitHub'"), 'Showcase cards are missing explicit GitHub repository links in both languages');
check(!app.includes('FINAL_RESEARCH_REPORT'), 'Dashboard still links to missing FINAL_RESEARCH_REPORT files');
check(
  !app.includes('href="https://github.com/ekatmoz88-alt/github-profile-dashboard-vite"\n                target="_blank"\n                rel="noopener noreferrer"\n                aria-label="ППО Территория'),
  'Territory card still points to the dashboard repository',
);
check(!rolePortfolio.includes('24 таблиц PostgreSQL'), 'Role portfolio contains the unsupported 24-table PostgreSQL claim');
check(!rolePortfolio.includes("tags: ['Evidence boundaries', 'PostgreSQL'"), 'AI QA Territory tags still claim PostgreSQL');
check(!rolePortfolio.includes("tags: ['System analysis', 'PostgreSQL'"), 'Technical Writer Territory tags still claim PostgreSQL');
check(workflow.includes('architecture-case-studies.html'), 'Workflow does not track architecture-case-studies.html');
check(workflow.includes('npm run check:portfolio'), 'Workflow does not run portfolio validation');


/*
 * RED contract for the approved portfolio redesign.
 * These checks cover the agreed implementation scope; deferred evidence-detail sections are intentionally not blocking.
 */
const filmCardRepo = 'https://github.com/ekatmoz88-alt/film-optics-analyzer';
const filmRelease = './film-optics-analyzer.html';
check((showcase.match(/repoUrl: 'https:\/\/github\.com\/ekatmoz88-alt\/film-optics-analyzer'/g) || []).length === 2,
  'Film Optics Analyzer must keep a separate repository link in RU and EN');
check((showcase.match(/url: '\.\/film-optics-analyzer\.html'/g) || []).length === 2,
  'Film Optics Analyzer must link to the v1.0.0 release in RU and EN');
check(showcase.includes(filmCardRepo) && showcase.includes(filmRelease),
  'Film Optics Analyzer repository and release destinations must both be present');
check(!/\b(?:demoUrl|liveDemoUrl)\s*:/.test(showcase) && !/Live Demo/i.test(showcase),
  'Film Optics Analyzer must not advertise an unpublished Live Demo');

const architectureCases = [...architecturePage.matchAll(/<article class="case">([\s\S]*?)<\/article>/g)]
  .map((match) => match[1]);
check(architectureCases.length === 4,
  'Architecture Case Studies must preserve exactly four existing case studies');
for (const [index, caseMarkup] of architectureCases.entries()) {
  const sourceLinks = [...caseMarkup.matchAll(/<a\b[^>]*href="https:\/\/github\.com\//g)];
  check(sourceLinks.length >= 4,
    `Architecture case ${index + 1} must link to source evidence for its technical materials`);
  check(/architecture|C4/i.test(caseMarkup),
    `Architecture case ${index + 1} is missing its architecture material`);
  check(/sequence|flow|handshake/i.test(caseMarkup),
    `Architecture case ${index + 1} is missing an interaction sequence`);
}
for (const [label, pattern] of [
  ['project registry', /Core projects and documentation|Реестр проектов/i],
]) {
  check(pattern.test(auditPage), `Portfolio Audit is missing the required ${label} section`);
}
check(/<html[^>]*lang="(?:en|ru)"/i.test(auditPage) &&
  /Selected projects and documentation|Избранные проекты и документация/i.test(auditPage),
  'Portfolio Audit must retain a valid document language and a localized title');
check(/<html[^>]*lang="(?:en|ru)"/i.test(architecturePage),
  'Architecture Case Studies must declare its document language');


/*
 * Approved portfolio positioning contract.
 */
const approvedPositioning = {
  ru: 'Системный аналитик | Верификация API и ИИ-систем',
  en: 'Systems Analyst | API & AI Systems Verification',
};
const filmPage = read('film-optics-analyzer.html');
const pageControls = read('public/portfolio-page-controls.js');
for (const [label, source] of [
  ['homepage', rolePortfolio],
  ['Film Optics page', read('src/FilmOpticsProduct.jsx')],
  ['Architecture page translations', pageControls],
  ['Portfolio Audit translations', pageControls],
]) {
  check(source.includes(approvedPositioning.ru) && source.includes(approvedPositioning.en),
    `${label} must contain the approved RU and EN positioning`);
}
for (const [label, page] of [
  ['homepage', read('index.html')],
  ['Film Optics page', filmPage],
  ['Architecture page', architecturePage],
  ['Portfolio Audit page', auditPage],
]) {
  const descriptionMeta = (page.match(/<meta\b[^>]*>/gi) || [])
    .find((tag) => /\bname=["']description["']/i.test(tag));
  check(
    Boolean(descriptionMeta && descriptionMeta.includes(approvedPositioning.en)),
    `${label} description metadata must include the approved English positioning`,
  );
}

if (errors.length) {
  console.error('Portfolio validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Portfolio validation passed: ${repositoryUrls.length} repository links, ${liveUrls.length} project URLs, Territory references and workflow paths checked.`);
