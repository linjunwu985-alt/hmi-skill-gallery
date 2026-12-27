// 从 data/source-people.json 生成 assets/js/data.js
// 用法：node scripts/build-data.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SKILLS, SITE } from "./skills.config.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = JSON.parse(fs.readFileSync(path.join(root, "data/source-people.json"), "utf8"));
const people = source.people;

const RELATION_RANK = { inhouse: 0, partner: 1, project: 2, supplier: 3, concept: 4 };

const slim = (p) => ({
  name: p.name,
  brand: p.brand,
  title: p.title,
  url: p.url,
  home: p.home || "",
  kind: p.kind || "项目",
  relation: p.relation || "project",
  tags: p.tags || [],
  note: p.note || "",
});

const skills = SKILLS.map((skill) => {
  const matched = people
    .map((p, index) => ({ ...slim(p), _index: index }))
    .filter((p) => p.kind === "项目" && p.tags.includes(skill.tag))
    .sort((a, b) => {
      const ra = RELATION_RANK[a.relation] ?? 9;
      const rb = RELATION_RANK[b.relation] ?? 9;
      return ra - rb || a._index - b._index;
    });

  // 同一项目 URL 只保留一次
  const seen = new Set();
  const projects = [];
  for (const p of matched) {
    if (seen.has(p.url)) continue;
    seen.add(p.url);
    projects.push(p);
  }

  const curated = skill.curated.map((pick) => {
    const hit =
      matched.find((p) => p.name === pick.name && p.title === pick.title) ||
      matched.find((p) => p.name === pick.name && p.title.includes(pick.title)) ||
      matched.find((p) => p.title === pick.title);
    if (!hit) throw new Error(`未匹配到精选项目：${skill.slug} / ${pick.name} / ${pick.title}`);
    return { ...hit, _index: undefined };
  });

  const designers = new Set(projects.map((p) => p.name));
  const brands = new Set(projects.map((p) => p.brand));

  return {
    slug: skill.slug,
    num: skill.num,
    tag: skill.tag,
    title: skill.title,
    en: skill.en,
    field: skill.field,
    accent: skill.accent,
    tagline: skill.tagline,
    desc: skill.desc,
    points: skill.points,
    curated,
    art: skill.art,
    stats: {
      projects: projects.length,
      designers: designers.size,
      brands: brands.size,
    },
    projects: projects.map(({ _index, ...rest }) => rest),
  };
});

const payload = {
  site: SITE,
  source: {
    name: source.source,
    url: source.sourceUrl,
    repo: source.sourceRepo,
    snapshot: source.snapshot,
    collected: source.collected,
    counts: source.counts,
  },
  totals: {
    skills: skills.length,
    records: people.length,
    projects: people.filter((p) => p.kind === "项目").length,
    plates: skills.length,
    designers: new Set(people.map((p) => p.name)).size,
    brands: new Set(people.map((p) => p.brand)).size,
  },
  skills,
};

const out = path.join(root, "assets/js/data.js");
const body = `/* 由 scripts/build-data.mjs 生成，请勿手改。数据来源：HMI Folio（${source.snapshot} 快照）。 */\nwindow.HMI_ATLAS = ${JSON.stringify(payload, null, 1)};\n`;
fs.writeFileSync(out, body);

console.log(`wrote ${path.relative(root, out)} (${(fs.statSync(out).size / 1024).toFixed(1)} KB)`);
for (const s of skills) {
  console.log(
    `${s.num} ${s.title.padEnd(5, "　")} projects=${String(s.stats.projects).padStart(3)} designers=${String(s.stats.designers).padStart(3)} brands=${String(s.stats.brands).padStart(2)} curated=${s.curated.length}`,
  );
}
