import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outputPath = path.join(rootDir, 'src', 'data', 'github.json');

const USERNAME = process.env.GITHUB_USERNAME || 'piyushtripathi9424';
const TOKEN = process.env.GITHUB_TOKEN || '';

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'forgotten-kingdom-snapshot-script',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function fetchJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`GitHub API ${res.status} for ${url}: ${body.slice(0, 200)}`);
  }
  return res.json();
}

function extractRepoName(repositoryUrl) {
  const parts = String(repositoryUrl || '').split('/');
  if (parts.length >= 2) {
    return `${parts[parts.length - 2]}/${parts[parts.length - 1]}`;
  }
  return 'unknown/repo';
}

async function main() {
  if (!USERNAME.trim()) {
    const emptySnapshot = {
      username: '',
      asOf: new Date().toISOString().slice(0, 10),
      mergedCount: null,
      reviewedCount: null,
      recentMergedPRs: [],
    };
    await fs.writeFile(outputPath, `${JSON.stringify(emptySnapshot, null, 2)}\n`, 'utf8');
    console.log('Wrote neutral empty GitHub snapshot (no username configured).');
    return;
  }

  const mergedQuery = encodeURIComponent(
    `type:pr is:merged author:${USERNAME} org:meshery org:layer5io org:meshery-extensions org:blowhorn-ai`,
  );
  const reviewedQuery = encodeURIComponent(
    `type:pr reviewed-by:${USERNAME} -author:${USERNAME}`,
  );

  const [mergedData, reviewedData] = await Promise.all([
    fetchJson(`https://api.github.com/search/issues?q=${mergedQuery}&sort=updated&order=desc&per_page=100`),
    fetchJson(`https://api.github.com/search/issues?q=${reviewedQuery}&sort=updated&order=desc&per_page=10`),
  ]);

  const items = Array.isArray(mergedData.items) ? mergedData.items : [];
  const recentMergedPRs = items
    .map((item) => ({
      number: item.number,
      title: item.title,
      url: item.html_url,
      repo: extractRepoName(item.repository_url),
      mergedAt: (item.closed_at || item.updated_at || '').slice(0, 10),
    }))
    .sort((a, b) => b.mergedAt.localeCompare(a.mergedAt));

  const snapshot = {
    username: USERNAME,
    asOf: new Date().toISOString().slice(0, 10),
    mergedCount: typeof mergedData.total_count === 'number' ? mergedData.total_count : items.length,
    reviewedCount: typeof reviewedData.total_count === 'number' ? reviewedData.total_count : 0,
    recentMergedPRs,
  };

  await fs.writeFile(outputPath, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
  console.log(
    `Wrote ${outputPath} as of ${snapshot.asOf}: ${snapshot.mergedCount} merged PRs, ${snapshot.reviewedCount} pull requests reviewed.`,
  );
}

main().catch((err) => {
  console.error('Failed to fetch GitHub snapshot:', err.message);
  process.exit(1);
});
