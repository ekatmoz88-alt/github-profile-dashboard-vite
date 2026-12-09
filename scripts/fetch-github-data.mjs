import { mkdir, writeFile } from 'node:fs/promises';

const username = 'ekatmoz88-alt';
const api = 'https://api.github.com';
const token = process.env.GITHUB_TOKEN;
const headers = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

const featuredRepositories = [
  'quietgridlabs-c4-editor',
  'adp201p4-hardware-spec',
  'api-docs-portfolio-v2',
  'cobalt-ui-navigation-docs',
  'fintech-docs-demo',
  'global11-demo-data-platform',
  'territory-descriptor-unified',
  'technical-writing-workflows',
  'agentic-ai-workbench',
  'ss-tmk-specification',
  'sois-onboard-interface-architecture',
  'viwi-vsm-architecture',
  'technical-writing-portfolio',
  'network-schedule-docs',
];

const liveSites = {
  'quietgridlabs-c4-editor': 'https://ekatmoz88-alt.github.io/quietgridlabs-c4-editor/',
  'adp201p4-hardware-spec': 'https://ekatmoz88-alt.github.io/adp201p4-hardware-spec/',
  'api-docs-portfolio-v2': 'https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/',
  'cobalt-ui-navigation-docs': 'https://ekatmoz88-alt.github.io/cobalt-ui-navigation-docs/',
  'fintech-docs-demo': 'https://ekatmoz88-alt.github.io/fintech-docs-demo/',
  'global11-demo-data-platform': 'https://ekatmoz88-alt.github.io/global11-demo-data-platform/',
  'territory-descriptor-unified': 'https://ekatmoz88-alt.github.io/territory-descriptor-unified/',
  'technical-writing-workflows': 'https://ekatmoz88-alt.github.io/technical-writing-workflows/',
  'ss-tmk-specification': 'https://ekatmoz88-alt.github.io/ss-tmk-specification/',
  'sois-onboard-interface-architecture': 'https://ekatmoz88-alt.github.io/sois-onboard-interface-architecture/',
  'viwi-vsm-architecture': 'https://ekatmoz88-alt.github.io/viwi-vsm-architecture/',
  'technical-writing-portfolio': 'https://ekatmoz88-alt.github.io/technical-writing-portfolio/',
  'network-schedule-docs': 'https://ekatmoz88-alt.github.io/network-schedule-docs/',
};
const extraSites = [
  'https://ekatmoz88-alt.github.io/github-profile-dashboard-vite/',
];

async function get(path) {
  const response = await fetch(`${api}${path}`, { headers });
  if (!response.ok) throw new Error(`GitHub API ${response.status}: ${path}`);
  return response.json();
}

async function optionalGet(path, fallback) {
  try {
    return { data: await get(path), error: null };
  } catch (error) {
    return { data: fallback, error: error.message };
  }
}

async function mapLimit(items, limit, worker) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const index = next++;
      if (index >= items.length) return;
      results[index] = await worker(items[index], index);
    }
  }));
  return results;
}

async function checkSite(url) {
  const checkedAt = new Date().toISOString();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    let response = await fetch(url, {
      method: 'HEAD', redirect: 'follow', signal: controller.signal,
      headers: { 'User-Agent': 'portfolio-site-health-check/1.0' },
    });
    if (response.status === 405 || response.status === 501) {
      response = await fetch(url, {
        method: 'GET', redirect: 'follow', signal: controller.signal,
        headers: { Range: 'bytes=0-0', 'User-Agent': 'portfolio-site-health-check/1.0' },
      });
    }
    return {
      url, ok: response.ok, status: response.ok ? 'online' : 'unavailable',
      httpStatus: response.status, checkedAt, error: null,
    };
  } catch (error) {
    return {
      url, ok: false, status: 'unavailable', httpStatus: null, checkedAt,
      error: error.name === 'AbortError' ? 'Request timed out after 12 seconds' : error.message,
    };
  } finally {
    clearTimeout(timeout);
  }
}

const [rawProfile, rawRepositories, rawEvents] = await Promise.all([
  get(`/users/${username}`),
  get(`/users/${username}/repos?sort=updated&per_page=100&type=owner`),
  get(`/users/${username}/events/public?per_page=30`),
]);

const profileFields = [
  'avatar_url', 'login', 'name', 'bio', 'html_url', 'company', 'location',
  'blog', 'created_at', 'followers', 'following', 'public_repos',
];
const repositoryFields = [
  'id', 'name', 'description', 'language', 'stargazers_count', 'forks_count',
  'updated_at', 'html_url', 'homepage', 'private',
];
const profile = Object.fromEntries(profileFields.map((field) => [field, rawProfile[field]]));
const repositories = rawRepositories
  .filter((repo) => !repo.private)
  .map((repo) => Object.fromEntries(repositoryFields.map((field) => [field, repo[field]])));
const events = rawEvents.map((event) => ({
  id: event.id,
  type: event.type,
  created_at: event.created_at,
  repo: { name: event.repo?.name },
  payload: {
    commits_count: event.payload?.commits?.length || 1,
    ref_type: event.payload?.ref_type,
    action: event.payload?.action,
  },
}));

const repositoryDataEntries = await mapLimit(featuredRepositories, 4, async (name) => {
  const prefix = `/repos/${username}/${name}`;
  const [commitsResult, releasesResult, runsResult] = await Promise.all([
    optionalGet(`${prefix}/commits?per_page=3`, []),
    optionalGet(`${prefix}/releases?per_page=1`, []),
    optionalGet(`${prefix}/actions/runs?per_page=1`, { workflow_runs: [] }),
  ]);
  const commits = commitsResult.data.map((commit) => ({
    sha: commit.sha?.slice(0, 7),
    message: commit.commit?.message?.split('\n')[0],
    url: commit.html_url,
    date: commit.commit?.author?.date || commit.commit?.committer?.date || null,
  }));
  const releaseRaw = releasesResult.data[0] || null;
  const run = runsResult.data.workflow_runs?.[0] || null;
  return [name, {
    commits,
    release: releaseRaw ? {
      name: releaseRaw.name || releaseRaw.tag_name,
      tag_name: releaseRaw.tag_name,
      url: releaseRaw.html_url,
      published_at: releaseRaw.published_at,
    } : null,
    ci: run ? {
      name: run.name,
      status: run.status,
      conclusion: run.conclusion,
      url: run.html_url,
      created_at: run.created_at,
    } : null,
    errors: {
      commits: commitsResult.error,
      releases: releasesResult.error,
      ci: runsResult.error,
    },
  }];
});
const repositoryData = Object.fromEntries(repositoryDataEntries);

const siteUrls = [...new Set([...Object.values(liveSites), ...extraSites])];
const sites = await mapLimit(siteUrls, 4, checkSite);
const siteByUrl = Object.fromEntries(sites.map((site) => [site.url, site]));
const repositorySites = Object.fromEntries(
  Object.entries(liveSites).map(([name, url]) => [name, siteByUrl[url]])
);

const output = {
  schemaVersion: 2,
  generatedAt: new Date().toISOString(),
  profile,
  repositories,
  events,
  repositoryData,
  repositorySites,
  sites,
};

await mkdir('public/data', { recursive: true });
await writeFile('public/data/github.json', JSON.stringify(output, null, 2) + '\n');
console.log(
  `GitHub snapshot generated: ${repositories.length} public repositories, ` +
  `${events.length} events, ${Object.keys(repositoryData).length} project summaries, ${sites.length} site checks`
);
