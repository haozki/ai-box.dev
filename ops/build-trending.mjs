// 从 ops/data/stars/*.json 快照聚合榜单 → ops/data/trending.json
// 规则：
//  - 若存在“约 1 个月前（≥25 天）”的快照 → mode=delta：按 star 增量排序，展示「较 N 天前 +Δ★」
//  - 否则 → mode=total：按当前总 star 排序（过渡期口径）
//  - 同一个 GitHub 仓库对应多个 slug 时只保留一个代表（优先与仓库同名的 slug，否则字母序第一个）

import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OPS_DIR = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(OPS_DIR, 'data');
const STARS_DIR = path.join(DATA_DIR, 'stars');
const OUT_FILE = path.join(DATA_DIR, 'trending.json');

const WINDOW_MIN_DAYS = 25; // 满 25 天即可近似当作“月”基线

function toUTC(dateStr) {
  return Date.parse(`${dateStr}T00:00:00Z`);
}

async function main() {
  const files = (await readdir(STARS_DIR))
    .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f))
    .sort();
  if (files.length === 0) throw new Error(`没有找到快照文件：${STARS_DIR}`);

  const snapshots = [];
  for (const f of files) {
    snapshots.push(JSON.parse(await readFile(path.join(STARS_DIR, f), 'utf-8')));
  }

  const latest = snapshots[snapshots.length - 1];
  const latestTs = toUTC(latest.date);

  let baseline = null;
  for (let i = snapshots.length - 2; i >= 0; i--) {
    const days = Math.round((latestTs - toUTC(snapshots[i].date)) / 86400000);
    if (days >= WINDOW_MIN_DAYS) {
      baseline = snapshots[i];
      break;
    }
  }

  const mode = baseline ? 'delta' : 'total';
  const windowDays = baseline
    ? Math.round((latestTs - toUTC(baseline.date)) / 86400000)
    : null;

  // 同一 repo 去重：挑代表 slug
  const byRepo = new Map();
  for (const [slug, info] of Object.entries(latest.entries)) {
    const key = info.repo.toLowerCase();
    const repoName = key.split('/')[1] ?? '';
    const cur = byRepo.get(key);
    if (!cur) {
      byRepo.set(key, { slug, info });
    } else {
      const curMatches = cur.slug.toLowerCase() === repoName;
      const newMatches = slug.toLowerCase() === repoName;
      const curPreferred = curMatches && !newMatches;
      if (!curPreferred && (newMatches || slug < cur.slug)) {
        byRepo.set(key, { slug, info });
      }
    }
  }

  const items = [];
  for (const { slug, info } of byRepo.values()) {
    const prev = baseline?.entries?.[slug];
    const delta = prev ? info.stars - prev.stars : null;
    items.push({
      slug,
      repo: info.repo,
      stars: info.stars,
      delta,
      pushedAt: info.pushedAt ?? null,
      forks: info.forks ?? null,
    });
  }

  if (mode === 'delta') {
    items.sort((a, b) => (b.delta ?? -Infinity) - (a.delta ?? -Infinity) || b.stars - a.stars || a.slug.localeCompare(b.slug));
  } else {
    items.sort((a, b) => b.stars - a.stars || a.slug.localeCompare(b.slug));
  }

  const out = {
    generatedAt: new Date().toISOString(),
    date: latest.date,
    mode,
    windowDays,
    baselineDate: baseline?.date ?? null,
    source: latest.source,
    compared: items.length,
    items,
  };

  await writeFile(OUT_FILE, JSON.stringify(out, null, 2) + '\n', 'utf-8');
  console.log(`快照数：${snapshots.length}（最新 ${latest.date}）`);
  console.log(`榜单模式：${mode}${baseline ? `（基线 ${baseline.date}，跨 ${windowDays} 天）` : '（无 ≥25 天前基线，过渡期总 star 榜）'}`);
  console.log(`去重后仓库：${items.length}`);
  console.log('Top 8：');
  for (const it of items.slice(0, 8)) {
    const extra = it.delta !== null ? `（+${it.delta}）` : '';
    console.log(`  ${it.slug.padEnd(18)} ★ ${String(it.stars).padStart(7)}  ${it.repo} ${extra}`);
  }
  console.log('已写入:', path.relative(process.cwd(), OUT_FILE));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
