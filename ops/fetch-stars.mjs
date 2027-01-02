// 抓取 GitHub star 快照：数据来源 ungh.cc（免 key 的 GitHub API 代理）。
// 用法：node ops/fetch-stars.mjs   （等价于 npm run ops:stars）
// 输入：ops/data/repos.json（slug → owner/repo）
// 输出：ops/data/stars/YYYY-MM-DD.json

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OPS_DIR = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(OPS_DIR, 'data');
const REPOS_FILE = path.join(DATA_DIR, 'repos.json');
const STARS_DIR = path.join(DATA_DIR, 'stars');

const CONCURRENCY = 5;
const TIMEOUT_MS = 15000;
const RETRIES = 3;

function localDate(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchRepo(repo) {
  const url = `https://ungh.cc/repos/${repo}`;
  let lastErr;
  for (let attempt = 1; attempt <= RETRIES; attempt++) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, {
        signal: ctrl.signal,
        headers: { accept: 'application/json', 'user-agent': 'aibox-stars-bot' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const r = json?.repo;
      if (!r || typeof r.stars !== 'number') throw new Error('bad payload');
      return {
        stars: r.stars,
        pushedAt: r.pushedAt ?? null,
        forks: typeof r.forks === 'number' ? r.forks : null,
      };
    } catch (err) {
      lastErr = err;
      if (attempt < RETRIES) await sleep(400 * attempt);
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastErr;
}

async function runPool(items, limit, worker) {
  const results = new Array(items.length);
  let next = 0;
  async function lane() {
    while (true) {
      const i = next++;
      if (i >= items.length) return;
      results[i] = await worker(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, lane));
  return results;
}

async function main() {
  const repos = JSON.parse(await readFile(REPOS_FILE, 'utf-8'));
  const slugs = Object.keys(repos);
  const date = localDate();

  console.log(`抓取 ${slugs.length} 个仓库的 star 快照（source: ungh.cc, date: ${date}）...`);

  const settled = await runPool(slugs, CONCURRENCY, async (slug) => {
    try {
      const info = await fetchRepo(repos[slug]);
      return { slug, ok: true, info };
    } catch (err) {
      return { slug, ok: false, error: err?.message ?? String(err) };
    }
  });

  const entries = {};
  const missing = [];
  for (const r of settled) {
    if (r.ok) {
      entries[r.slug] = { repo: repos[r.slug], ...r.info };
    } else {
      missing.push(r.slug);
      console.warn(`  [失败] ${r.slug} (${repos[r.slug]}): ${r.error}`);
    }
  }

  const snapshot = {
    date,
    source: 'ungh.cc',
    fetchedAt: new Date().toISOString(),
    entries,
    missing,
  };

  await mkdir(STARS_DIR, { recursive: true });
  const outFile = path.join(STARS_DIR, `${date}.json`);
  await writeFile(outFile, JSON.stringify(snapshot, null, 2) + '\n', 'utf-8');

  const top = Object.entries(entries)
    .sort((a, b) => b[1].stars - a[1].stars)
    .slice(0, 5)
    .map(([slug, v]) => `${slug}=${v.stars}`);
  console.log(`完成：成功 ${Object.keys(entries).length} / 失败 ${missing.length}`);
  console.log('Top 5:', top.join(', '));
  console.log('快照已写入:', path.relative(process.cwd(), outFile));

  if (Object.keys(entries).length === 0) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
