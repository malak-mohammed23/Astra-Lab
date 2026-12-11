/**
 * Content-integrity checks (audit items P0-14, P0-15, P0-20).
 * - Every bilingual string has non-empty English AND Arabic text.
 * - Every internal ID / route referenced by the data actually exists.
 * - A unit can only be "available" if its lesson really exists.
 */
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { paths } from "../data/curriculum.ts";
import { missions } from "../data/missions.ts";
import { tools } from "../data/tools.ts";
import { sources } from "../data/sources.ts";
import { glossary } from "../data/glossary.ts";
import { guides } from "../data/guides.ts";
import { lessons } from "../content/lessons/index.ts";
import * as founder from "../data/founder.ts";
import { ui } from "../lib/ui.ts";

type Problem = string;

/** Walk any value and report {en, ar} objects with a missing or empty side. */
function bilingualProblems(value: unknown, path: string, out: Problem[]) {
  if (Array.isArray(value)) {
    value.forEach((v, i) => bilingualProblems(v, `${path}[${i}]`, out));
    return;
  }
  if (value && typeof value === "object") {
    const o = value as Record<string, unknown>;
    if ("en" in o || "ar" in o) {
      const keys = Object.keys(o);
      const isL = keys.every((k) => k === "en" || k === "ar");
      if (isL) {
        if (typeof o.en !== "string" || !o.en.trim()) out.push(`${path}: missing English`);
        if (typeof o.ar !== "string" || !o.ar.trim()) out.push(`${path}: missing Arabic`);
        return;
      }
    }
    for (const [k, v] of Object.entries(o)) bilingualProblems(v, `${path}.${k}`, out);
  }
}

describe("Bilingual parity (EN + AR)", () => {
  const sets: [string, unknown][] = [
    ["curriculum", paths],
    ["missions", missions],
    ["tools", tools],
    ["sources", sources],
    ["glossary", glossary],
    ["guides", guides],
    ["lessons", lessons],
    ["founder", founder],
    ["ui", ui],
  ];
  for (const [name, data] of sets) {
    test(`${name}: every string has English and Arabic`, () => {
      const problems: Problem[] = [];
      bilingualProblems(data, name, problems);
      assert.deepEqual(problems, []);
    });
  }
});

describe("Internal references", () => {
  const sourceIds = new Set(sources.map((s) => s.id));
  const missionIds = new Set<string>(missions.map((m) => m.id));
  const toolIds = new Set(tools.map((t) => t.id));
  const lessonSlugs = new Set(lessons.map((l) => l.slug));
  const glossaryIds = new Set(glossary.map((g) => g.id));
  const pathSlugs = new Set(paths.map((p) => p.slug));
  const missionSlugs = new Set(missions.map((m) => m.slug));

  test("IDs are unique", () => {
    for (const [name, ids] of [
      ["sources", sources.map((s) => s.id)],
      ["glossary", glossary.map((g) => g.id)],
      ["tools", tools.map((t) => t.id)],
      ["missions", missions.map((m) => m.id)],
    ] as const) {
      assert.equal(new Set(ids).size, ids.length, `duplicate id in ${name}`);
    }
  });

  test("curriculum points only at existing sources, missions, tools and lessons", () => {
    const problems: Problem[] = [];
    for (const p of paths) {
      for (const t of p.tools) if (!toolIds.has(t)) problems.push(`${p.id}: unknown tool ${t}`);
      for (const m of p.missions) if (!missionIds.has(m)) problems.push(`${p.id}: unknown mission ${m}`);
      for (const u of p.units) {
        for (const s of u.sources) if (!sourceIds.has(s)) problems.push(`${p.id}-${u.id}: unknown source ${s}`);
        for (const m of u.missions) if (!missionIds.has(m)) problems.push(`${p.id}-${u.id}: unknown mission ${m}`);
        if (u.lessonSlug && !lessonSlugs.has(u.lessonSlug)) problems.push(`${p.id}-${u.id}: unknown lesson ${u.lessonSlug}`);
      }
    }
    assert.deepEqual(problems, []);
  });

  test("lessons point only at existing sources, glossary terms and paths", () => {
    const problems: Problem[] = [];
    for (const l of lessons) {
      if (!pathSlugs.has(l.pathSlug)) problems.push(`${l.id}: unknown path ${l.pathSlug}`);
      for (const s of l.references) if (!sourceIds.has(s)) problems.push(`${l.id}: unknown source ${s}`);
      for (const v of l.vocabulary) if (!glossaryIds.has(v)) problems.push(`${l.id}: unknown glossary term ${v}`);
      for (const f of l.further) if (!f.external && !isKnownRoute(f.href)) problems.push(`${l.id}: dead internal link ${f.href}`);
    }
    assert.deepEqual(problems, []);
  });

  test("tools: internal links resolve, external links use https", () => {
    const problems: Problem[] = [];
    for (const t of tools) {
      if (t.kind === "original" && !isKnownRoute(t.href)) problems.push(`${t.id}: dead internal link ${t.href}`);
      if (t.kind === "external" && !t.href.startsWith("https://")) problems.push(`${t.id}: not https ${t.href}`);
      if (t.sourceId && !sourceIds.has(t.sourceId)) problems.push(`${t.id}: unknown source ${t.sourceId}`);
    }
    assert.deepEqual(problems, []);
  });

  test("source links use https", () => {
    const bad = sources.filter((s) => !s.url.startsWith("https://")).map((s) => s.id);
    assert.deepEqual(bad, []);
  });

  function isKnownRoute(href: string): boolean {
    const path = href.split("#")[0];
    const fixed = new Set(["/", "/academy", "/simulations", "/missions", "/library", "/guides", "/glossary", "/about", "/privacy", "/founder"]);
    if (fixed.has(path)) return true;
    const [, section, slug] = path.split("/");
    if (section === "learn") return lessonSlugs.has(slug);
    if (section === "missions") return missionSlugs.has(slug);
    if (section === "academy") return pathSlugs.has(slug);
    return false;
  }
});

describe("Publish gate", () => {
  test("a unit is 'available' only when its lesson exists, and vice versa", () => {
    const problems: Problem[] = [];
    for (const p of paths)
      for (const u of p.units) {
        if (u.status === "available" && !u.lessonSlug) problems.push(`${p.id}-${u.id}: available but has no lesson`);
        if (u.status !== "available" && u.lessonSlug) problems.push(`${p.id}-${u.id}: has a lesson but is not marked available`);
      }
    assert.deepEqual(problems, []);
  });

  test("lessons are numbered 1..n within each path and quizzes are well formed", () => {
    const problems: Problem[] = [];
    for (const slug of new Set(lessons.map((l) => l.pathSlug))) {
      const nums = lessons.filter((l) => l.pathSlug === slug).map((l) => l.number).sort((a, b) => a - b);
      nums.forEach((n, i) => n !== i + 1 && problems.push(`${slug}: lesson numbers ${nums.join(",")}`));
    }
    for (const l of lessons)
      for (const q of l.quiz)
        if (q.correct < 0 || q.correct >= q.options.length) problems.push(`${l.id} ${q.id}: answer index out of range`);
    assert.deepEqual([...new Set(problems)], []);
  });

  test("published lessons carry a visible review note", () => {
    for (const l of lessons) assert.ok(l.reviewNote.en.trim() && l.reviewNote.ar.trim(), `${l.id}: missing review note`);
  });
});
