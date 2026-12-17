import { readFileSync } from 'node:fs';
import { URL } from 'node:url';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const showcase = read('src/PortfolioShowcase.jsx');
const app = read('src/App.jsx');
const rolePortfolio = read('src/RolePortfolio.jsx');
const workflow = read('.github/workflows/pages.yml');
const resume = read('public/resume.html');

const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};

const skillLinks = [...resume.matchAll(/<a class="chip chip-link[^"]*" href="#([^"]+)">([^<]+)<\/a>/g)];
const skillTargets = new Set([...resume.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
check(skillLinks.length === 4, 'Resume professional-focus chips must be clickable project links');
for (const [, target] of skillLinks) {
  check(skillTargets.has(target), `Resume skill link has no matching project: #${target}`);
}
for (const [label, target] of [
  ['Анализ исходного кода', 'project-ai-claim'],
  ['Docs-as-Code · CI', 'project-api-docs'],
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
  showcase.includes("section: '11 проектов — системный анализ, API и проверка ИИ'") &&
  showcase.includes("section: '11 projects — systems analysis, APIs, and AI verification'"),
  'Showcase section labels must match the current RU and EN portfolio',
);
check(
  (showcase.match(/title: 'AI Claim Verification'/g) || []).length === 2,
  'AI Claim Verification must have both RU and EN showcase cards',
);
check(
  (showcase.match(/title: 'UMMS Local SOAP Stand[^']*'/g) || []).length === 2,
  'UMMS Local SOAP Stand must have both RU and EN showcase cards',
);
check(
  showcase.includes("repoUrl: 'https://github.com/ekatmoz88-alt/umms-local-stand'") &&
  showcase.includes('/actions/runs/49795737841'),
  'UMMS Local SOAP Stand repository and CI result links are missing',
);
check(
  showcase.includes("repoUrl: 'https://github.com/ekatmoz88-alt/ai-claim-verification'"),
  'AI Claim Verification repository link is missing',
);
check(
  (showcase.match(/project\.illustration === 'claim-verification'/g) || []).length === 1,
  'AI Claim Verification LEGO illustration is missing or duplicated',
);

check(
  (showcase.match(/title: 'Agentic AI Workbench[^']*'/g) || []).length === 2,
  'Agentic AI Workbench showcase cards are missing or duplicated',
);
check(
  showcase.includes("repoUrl: 'https://github.com/ekatmoz88-alt/agentic-ai-workbench'"),
  'Agentic AI Workbench repository link is missing',
);
check(showcase.includes("status: 'Прототип реализован · в разработке'"), 'Russian agentic AI card must reflect the implemented prototype status');
check(showcase.includes("status: 'Prototype implemented · in development'"), 'English agentic AI card must reflect the implemented prototype status');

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

if (errors.length) {
  console.error('Portfolio validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Portfolio validation passed: ${repositoryUrls.length} repository links, ${liveUrls.length} project URLs, Territory references and workflow paths checked.`);
