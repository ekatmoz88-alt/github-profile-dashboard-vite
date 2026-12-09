import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const username = 'ekatmoz88-alt';
const api = 'https://api.github.com';
const token = process.env.GITHUB_TOKEN;

const REQUEST_TIMEOUT_MS = 20000;
const MAX_ATTEMPTS = 3;
const MAX_RETRY_DELAY_MS = 30000;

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

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function retryDelay(response, attempt) {
  const retryAfter = response?.headers?.get('retry-after');
  if (retryAfter) {
    const seconds = Number(retryAfter);
    const dateDelay = Date.parse(retryAfter) - Date.now();
    const delay = Number.isFinite(seconds) ? seconds * 1000 : dateDelay;
    if (Number.isFinite(delay) && delay > 0) {
      return Math.min(delay, MAX_RETRY_DELAY_MS);
    }
  }

  const reset = Number(response?.headers?.get('x-ratelimit-reset'));
  if (response?.status === 403 && Number.isFinite(reset) && reset > 0) {
    const delay = reset * 1000 - Date.now() + 1000;
    if (delay > 0) return Math.min(delay, MAX_RETRY_DELAY_MS);
  }

  return Math.min(1000 * (2 ** (attempt - 1)), MAX_RETRY_DELAY_MS);
}

function logRateLimit(response, path) {
  const limit = response.headers.get('x-ratelimit-limit');
  const remaining = response.headers.get('x-ratelimit-remaining');
  const reset = response.headers.get('x-ratelimit-reset');
  const retryAfter = response.headers.get('retry-after');

  if (remaining !== null && Number(remaining) <= 10) {
    const resetAt = reset
      ? new Date(Number(reset) * 1000).toISOString()
      : 'unknown';

    console.warn(
      `[GitHub API] Low rate limit: ${remaining}/${limit ?? '?'} remaining; ` +
      `reset=${resetAt}; endpoint=${path}`
    );
  }

  if (retryAfter) {
    console.warn(`[GitHub API] Retry-After=${retryAfter}; endpoint=${path}`);
  }
}

async function get(path) {
  let lastError;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    let response;

    try {
      response = await fetch(`${api}${path}`, {
        headers,
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      logRateLimit(response, path);

      if (response.ok) {
        try {
          return await response.json();
        } catch {
          throw new Error(`Invalid JSON response: ${path}`);
        }
      }

      const retryableStatus =
        response.status === 429 ||
        response.status >= 500 ||
        (response.status === 403 &&
          (response.headers.get('retry-after') !== null ||
            response.headers.get('x-ratelimit-remaining') === '0'));

      const error = new Error(
        `GitHub API ${response.status}: ${path}`
      );

      if (!retryableStatus || attempt === MAX_ATTEMPTS) {
        throw error;
      }

      lastError = error;
      const delay = retryDelay(response, attempt);

      console.warn(
        `[GitHub API] Attempt ${attempt}/${MAX_ATTEMPTS} failed; ` +
        `retrying in ${delay}ms: ${error.message}`
      );

      await sleep(delay);
    } catch (error) {
      if (error.message?.startsWith('GitHub API ')) throw error;

      lastError = error;
      if (attempt === MAX_ATTEMPTS) break;

      const delay = Math.min(
        1000 * (2 ** (attempt - 1)),
        MAX_RETRY_DELAY_MS
      );

      console.warn(
        `[GitHub API] Network/timeout error, attempt ${attempt}/${MAX_ATTEMPTS}; ` +
        `retrying in ${delay}ms: ${error.message}`
      );

      await sleep(delay);
    }
  }

  throw new Error(
    `GitHub API request failed after ${MAX_ATTEMPTS} attempts: ` +
    `${path}: ${lastError?.message ?? 'unknown error'}`
  );
}

async function optionalGet(path, fallback) {
  try {
    return { data: await get(path), error: null };
  } catch (error) {
    return { data: fallback, error: error.message };
  }
}

async function getAllRepositories() {
  const result = [];
  const perPage = 100;

  for (let page = 1; ; page += 1) {
    const items = await get(
      `/users/${username}/repos?sort=updated&per_page=${perPage}&type=owner&page=${page}`
    );

    if (!Array.isArray(items)) {
      throw new Error(`Invalid repositories response on page ${page}`);
    }

    result.push(...items);

    if (items.length < perPage) break;
  }

  return result;
}

async function mapLimit(items, limit, worker) {
  const results = new Array(items.length);
  let next = 0;

  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (true) {
        const index = next++;
        if (index >= items.length) return;
        results[index] = await worker(items[index], index);
      }
    })
  );

  return results;
}

async function checkSite(url) {
  const checkedAt = new Date().toISOString();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    let response = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': 'portfolio-site-health-check/1.0' },
    });

    if (response.status === 405 || response.status === 501) {
      response = await fetch(url, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal,
        headers: {
          Range: 'bytes=0-0',
          'User-Agent': 'portfolio-site-health-check/1.0',
        },
      });
    }

    return {
      url,
      ok: response.ok,
      status: response.ok ? 'online' : 'unavailable',
      httpStatus: response.status,
      checkedAt,
      error: null,
    };
  } catch (error) {
    return {
      url,
      ok: false,
      status: 'unavailable',
      httpStatus: null,
      checkedAt,
      error: error.name === 'AbortError'
        ? 'Request timed out after 12 seconds'
        : error.message,
    };
  } finally {
    clearTimeout(timeout);
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(`Snapshot validation failed: ${message}`);
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isIsoDate(value) {
  return typeof value === 'string' &&
    !Number.isNaN(Date.parse(value)) &&
    /^\d{4}-\d{2}-\d{2}T/.test(value);
}

function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

function validateSnapshot(data) {
  assert(isObject(data), 'root must be an object');
  assert(data.schemaVersion === 2, 'schemaVersion must be 2');
  assert(isIsoDate(data.generatedAt), 'generatedAt must be an ISO date');

  assert(isObject(data.profile), 'profile must be an object');
  assert(data.profile.login === username, 'profile.login mismatch');
  assert(isHttpUrl(data.profile.html_url), 'profile.html_url is invalid');

  assert(Array.isArray(data.repositories), 'repositories must be an array');
  assert(Array.isArray(data.events), 'events must be an array');
  assert(isObject(data.repositoryData), 'repositoryData must be an object');
  assert(isObject(data.repositorySites), 'repositorySites must be an object');
  assert(Array.isArray(data.sites), 'sites must be an array');

  const names = new Set();

  for (const repo of data.repositories) {
    assert(isObject(repo), 'repository entry must be an object');
    assert(Number.isInteger(repo.id), 'repository id must be an integer');
    assert(typeof repo.name === 'string' && repo.name.trim(), 'repository name is required');
    assert(!names.has(repo.name), `duplicate repository: ${repo.name}`);
    assert(isHttpUrl(repo.html_url), `invalid html_url for ${repo.name}`);
    assert(typeof repo.private === 'boolean', `private flag missing for ${repo.name}`);
    names.add(repo.name);
  }

  for (const event of data.events) {
    assert(isObject(event), 'event entry must be an object');
    assert(event.id !== undefined && event.id !== null, 'event id is required');
    assert(typeof event.type === 'string', 'event type is required');
    assert(isIsoDate(event.created_at), `invalid event date: ${event.id}`);
  }

  for (const name of featuredRepositories) {
    assert(
      Object.hasOwn(data.repositoryData, name),
      `missing repositoryData entry: ${name}`
    );

    const item = data.repositoryData[name];
    assert(isObject(item), `repositoryData entry must be an object: ${name}`);
    assert(Array.isArray(item.commits), `commits must be an array: ${name}`);
    assert(item.release === null || isObject(item.release), `invalid release: ${name}`);
    assert(item.ci === null || isObject(item.ci), `invalid ci: ${name}`);
    assert(isObject(item.errors), `errors must be an object: ${name}`);

    for (const key of ['commits', 'releases', 'ci']) {
      assert(
        item.errors[key] === null || typeof item.errors[key] === 'string',
        `invalid ${key} error field: ${name}`
      );
    }
  }

  for (const [name, site] of Object.entries(data.repositorySites)) {
    assert(isObject(site), `invalid repository site: ${name}`);
    assert(isHttpUrl(site.url), `invalid site URL: ${name}`);
    assert(typeof site.ok === 'boolean', `invalid site health flag: ${name}`);
    assert(isIsoDate(site.checkedAt), `invalid site check date: ${name}`);
  }

  for (const site of data.sites) {
    assert(isObject(site), 'site entry must be an object');
    assert(isHttpUrl(site.url), 'site URL is invalid');
    assert(typeof site.ok === 'boolean', `invalid site health flag: ${site.url}`);
    assert(isIsoDate(site.checkedAt), `invalid site check date: ${site.url}`);
  }
}

async function writeSnapshotSafely(output) {
  const directory = 'public/data';
  const target = join(directory, 'github.json');
  const temporary = join(
    directory,
    `.github.json.${process.pid}.${Date.now()}.tmp`
  );

  const serialized = `${JSON.stringify(output, null, 2)}\n`;

  // Validate serialization before touching the current snapshot.
  const parsed = JSON.parse(serialized);
  validateSnapshot(parsed);

  await mkdir(directory, { recursive: true });

  try {
    await writeFile(temporary, serialized, {
      encoding: 'utf8',
      flag: 'wx',
    });

    // Verify the exact bytes written to the temporary file.
    const written = JSON.parse(await readFile(temporary, 'utf8'));
    validateSnapshot(written);

    // Same-directory rename is atomic on the same filesystem.
    await rename(temporary, target);
  } catch (error) {
    await unlink(temporary).catch(() => {});
    throw error;
  }
}

const [rawProfile, rawRepositories, rawEvents] = await Promise.all([
  get(`/users/${username}`),
  getAllRepositories(),
  get(`/users/${username}/events/public?per_page=30`),
]);

assert(isObject(rawProfile), 'GitHub profile response must be an object');
assert(rawProfile.login === username, 'GitHub returned an unexpected profile');

assert(Array.isArray(rawRepositories), 'GitHub repositories response must be an array');
assert(Array.isArray(rawEvents), 'GitHub events response must be an array');

const profileFields = [
  'avatar_url', 'login', 'name', 'bio', 'html_url', 'company', 'location',
  'blog', 'created_at', 'followers', 'following', 'public_repos',
];

const repositoryFields = [
  'id', 'name', 'description', 'language', 'stargazers_count', 'forks_count',
  'updated_at', 'html_url', 'homepage', 'private',
];

const profile = Object.fromEntries(
  profileFields.map((field) => [field, rawProfile[field]])
);

const repositories = rawRepositories
  .filter((repo) => !repo.private)
  .map((repo) =>
    Object.fromEntries(repositoryFields.map((field) => [field, repo[field]]))
  );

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

const repositoryDataEntries = await mapLimit(
  featuredRepositories,
  4,
  async (name) => {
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
      date: commit.commit?.author?.date ||
        commit.commit?.committer?.date ||
        null,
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
  }
);

const repositoryData = Object.fromEntries(repositoryDataEntries);

const siteUrls = [...new Set([...Object.values(liveSites), ...extraSites])];
const sites = await mapLimit(siteUrls, 4, checkSite);

const siteByUrl = Object.fromEntries(
  sites.map((site) => [site.url, site])
);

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

await writeSnapshotSafely(output);

const endpointErrors = Object.values(repositoryData)
  .flatMap((item) => Object.entries(item.errors)
    .filter(([, error]) => error)
    .map(([endpoint, error]) => ({ endpoint, error })));

const unavailableSites = sites.filter((site) => !site.ok);

console.log(
  `GitHub snapshot generated: ${repositories.length} public repositories, ` +
  `${events.length} events, ${Object.keys(repositoryData).length} project summaries, ` +
  `${sites.length} site checks`
);

console.log(`Optional API errors: ${endpointErrors.length}`);
console.log(`Unavailable sites: ${unavailableSites.length}`);
console.log(`Generated at: ${output.generatedAt}`);
