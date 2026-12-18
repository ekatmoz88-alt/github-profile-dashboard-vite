import { readFileSync } from 'node:fs';
import { URL } from 'node:url';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const showcase = read('src/PortfolioShowcase.jsx');
const app = read('src/App.jsx');
const rolePortfolio = read('src/RolePortfolio.jsx');
const workflow = read('.github/workflows/pages.yml');
const resume = read('public/resume.html');
const readmeEn = read('README.md');
const readmeRu = read('README.ru.md');
const homepage = read('index.html');
const filmPage = read('film-optics-analyzer.html');
const filmComponent = read('src/FilmOpticsProduct.jsx');
const architecturePage = read('architecture-case-studies.html');
const auditPage = read('public/portfolio-audit.html');

const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};


const positioningRu = 'Системный аналитик | Верификация API и ИИ-систем';
const positioningEn = 'Systems Analyst | API & AI Systems Verification';
const legacyPositioning = /Системный аналитик[^\\n]*(?:Проверка программных систем и ИИ|Проверка ПО и ИИ)|Systems Analyst \\| Software & AI Systems Verification|SOFTWARE & AI SYSTEMS VERIFICATION/i;

check(readmeEn.startsWith(`# ${positioningEn}`), 'README.md must use the approved English positioning');
check(readmeRu.startsWith(`# ${positioningRu}`), 'README.ru.md must use the approved Russian positioning');
check(homepage.includes(positioningRu), 'Homepage metadata must use the approved Russian positioning');
check(rolePortfolio.includes(positioningRu), 'Homepage hero must use the approved Russian positioning');
check(resume.includes(positioningRu), 'Resume must use the approved Russian positioning');
check(resume.includes(positioningEn), 'Resume must include the approved English positioning');

check(rolePortfolio.includes('const HERO_COPY') && rolePortfolio.includes('HERO_COPY[language]'), 'Homepage hero positioning and summary must switch with the selected language');
check(architecturePage.includes('data-language-switch') && architecturePage.includes(positioningRu) && architecturePage.includes(positioningEn.replace('&', '&amp;')), 'Architecture page must expose the approved positioning and a RU/EN language switch');
check(auditPage.includes('data-language-switch') && auditPage.includes(positioningRu) && auditPage.includes(positioningEn.replace('&', '&amp;')), 'Portfolio audit page must expose the approved positioning and a RU/EN language switch');
check(filmPage.includes(positioningRu) && filmPage.includes(positioningEn.replace('&', '&amp;')), 'Film Optics page metadata must include the approved positioning in both languages');
check(filmComponent.includes(`positioning: '${positioningRu}'`) && filmComponent.includes(`positioning: '${positioningEn}'`), 'Film Optics page must visibly render the approved positioning in both languages');

for (const [label, source] of [
  ['README.md', readmeEn],
  ['README.ru.md', readmeRu],
  ['index.html', homepage],
  ['src/RolePortfolio.jsx', rolePortfolio],
  ['public/resume.html', resume],
  ['film-optics-analyzer.html', filmPage],
  ['architecture-case-studies.html', architecturePage],
  ['public/portfolio-audit.html', auditPage],
]) {
  check(!legacyPositioning.test(source), `Legacy positioning remains in ${label}`);
}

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
  (showcase.match(/releases\/tag\/v1\.0\.0/g) || []).length === 2,
  'Film Optics Analyzer release link must exist in both language versions',
);
check(
  showcase.includes("section: '9 проектов — системный анализ, архитектура и интеграции'") &&
  showcase.includes("section: '9 projects — systems analysis, architecture, and integrations'"),
  'Showcase section labels must match the current RU and EN portfolio',
);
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
check(!publicCopy.includes('UMMS') && !publicCopy.includes('ППО «Территория»') && !publicCopy.includes('Дешифратор') && !publicCopy.includes('CORE_*'), 'Public showcase text contains internal system names or table prefixes');
check(showcase.includes("repoUrl: 'https://github.com/ekatmoz88-alt/umms-local-stand'"), 'Legacy SOAP card must link to the dedicated local stand repository');
check(showcase.includes("title: 'SOAP API Reference'") && showcase.includes("title: 'Справочник SOAP API'"), 'SOAP API reference must use the approved title in both languages');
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
check(showcase.includes('Репозиторий GitHub') && showcase.includes('GitHub repository'), 'Showcase cards are missing explicit GitHub repository links in both languages');
check(!app.includes('FINAL_RESEARCH_REPORT'), 'Dashboard still links to missing FINAL_RESEARCH_REPORT files');
check(
  showcase.includes("url: 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/'"),
  'Territory card does not link to the Territory documentation site',
);
check(
  !app.includes('href="https://github.com/ekatmoz88-alt/github-profile-dashboard-vite"\n                target="_blank"\n                rel="noopener noreferrer"\n                aria-label="ППО Территория'),
  'Territory card still points to the dashboard repository',
);
check(!rolePortfolio.includes('24 таблиц PostgreSQL'), 'Role portfolio contains the unsupported 24-table PostgreSQL claim');
check(!rolePortfolio.includes("tags: ['Evidence boundaries', 'PostgreSQL'"), 'AI QA Territory tags still claim PostgreSQL');
check(!rolePortfolio.includes("tags: ['System analysis', 'PostgreSQL'"), 'Technical Writer Territory tags still claim PostgreSQL');
check(workflow.includes('architecture-case-studies.html'), 'Workflow does not track architecture-case-studies.html');
check(workflow.includes('npm run check:portfolio'), 'Workflow does not run portfolio validation');


check(resume.includes('data-language-switch') && resume.includes('data-ru=') && resume.includes('data-en='), 'Resume must provide a functional RU/EN switch for visible content');
check(resume.includes('localStorage') && resume.includes('portfolio-language'), 'Resume must persist the selected language across pages');
check(filmComponent.includes('data-language-switch') && filmComponent.includes('portfolio-language'), 'Film Optics page must expose and persist the selected language');
check(architecturePage.includes('portfolio-language'), 'Architecture page must persist the selected language');
check(rolePortfolio.includes('portfolio-language'), 'Dashboard must persist the selected language across pages');
check(showcase.includes('language === \'ru\'') && showcase.includes('PROJECTS[language]'), 'Dashboard project cards must use the selected language dataset');

if (errors.length) {
  console.error('Portfolio validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Portfolio validation passed: ${repositoryUrls.length} repository links, ${liveUrls.length} project URLs, Territory references and workflow paths checked.`);
