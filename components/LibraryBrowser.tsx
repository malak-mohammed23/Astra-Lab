"use client";

import { useId, useMemo, useState, type ComponentType } from "react";
import { ACCESSED_ON, reviewLabel, sourceTypeLabel, topicLabel, type Source, type SourceType, type Topic } from "@/data/sources";
import { t, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import {
  IconAcademy,
  IconExternal,
  IconGuide,
  IconLibrary,
  IconLink,
  IconOrbit,
  IconPending,
  IconSearch,
  IconShield,
  IconTable,
  IconWarning,
  IconCheck,
} from "./icons";

const typeIcon: Record<SourceType, ComponentType<{ size?: number }>> = {
  book: IconGuide,
  archive: IconLibrary,
  dataset: IconTable,
  tool: IconOrbit,
  tutorial: IconAcademy,
  policy: IconShield,
  standard: IconCheck,
  docs: IconLink,
};

export function LibraryBrowser({ sources, lang }: { sources: Source[]; lang: Locale }) {
  const id = useId();
  const ar = lang === "ar";
  const [q, setQ] = useState("");
  const [type, setType] = useState<SourceType | "all">("all");
  const [topic, setTopic] = useState<Topic | "all">("all");

  const types = useMemo(() => [...new Set(sources.map((s) => s.type))], [sources]);
  const topics = useMemo(() => [...new Set(sources.flatMap((s) => s.topics))], [sources]);

  const list = sources.filter((s) => {
    if (type !== "all" && s.type !== type) return false;
    if (topic !== "all" && !s.topics.includes(topic)) return false;
    if (q.trim()) {
      const hay = `${s.title} ${s.creator} ${s.purpose.en} ${s.purpose.ar} ${s.id}`.toLowerCase();
      if (!hay.includes(q.trim().toLowerCase())) return false;
    }
    return true;
  });

  const chip = (active: boolean) =>
    `inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
      active ? "border-accent bg-accent/10 text-accent" : "border-line-strong text-muted hover:border-faint hover:text-ink"
    }`;

  return (
    <div>
      {/* Filters */}
      <div className="space-y-5 border-y border-line py-6">
        <div className="relative max-w-md">
          <label htmlFor={`${id}-q`} className="sr-only">
            {t(ui.common.search, lang)}
          </label>
          <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-faint">
            <IconSearch size={18} />
          </span>
          <input
            id={`${id}-q`}
            type="search"
            value={q}
            placeholder={ar ? "ابحث بالعنوان أو الجهة أو المعرّف…" : "Search title, organization or ID…"}
            onChange={(e) => setQ(e.target.value)}
            className="field ps-10"
          />
        </div>
        <div role="group" aria-label={ar ? "نوع المصدر" : "Resource type"} className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={type === "all"} onClick={() => setType("all")} className={chip(type === "all")}>
            {t(ui.common.all, lang)}
          </button>
          {types.map((x) => {
            const Icon = typeIcon[x];
            return (
              <button key={x} type="button" aria-pressed={type === x} onClick={() => setType(x)} className={chip(type === x)}>
                <Icon size={15} /> {t(sourceTypeLabel[x], lang)}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor={`${id}-p`} className="eyebrow">
            {ar ? "الموضوع" : "Topic"}
          </label>
          <select id={`${id}-p`} value={topic} onChange={(e) => setTopic(e.target.value as Topic | "all")} className="field w-auto min-w-52">
            <option value="all">{t(ui.common.all, lang)}</option>
            {topics.map((x) => (
              <option key={x} value={x}>
                {t(topicLabel[x], lang)}
              </option>
            ))}
          </select>
          <p className="ms-auto font-mono text-xs text-faint" aria-live="polite">
            <span className="ltr">{list.length}</span> {t(ui.common.results, lang)}
          </p>
        </div>
      </div>

      {list.length === 0 && <p className="mt-10 text-muted">{t(ui.common.noResults, lang)}</p>}

      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {list.map((s) => {
          const Icon = typeIcon[s.type];
          return (
            <li key={s.id} className="group flex flex-col border border-line bg-surface/30 transition-colors hover:border-line-strong">
              <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
                <span className="flex items-center gap-2 text-sm text-muted">
                  <span className="text-accent">
                    <Icon size={17} />
                  </span>
                  {t(sourceTypeLabel[s.type], lang)}
                </span>
                <span className="font-mono text-xs text-faint ltr">{s.id}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl leading-snug text-ink" lang="en" dir="ltr" style={{ textAlign: ar ? "right" : "left" }}>
                  {s.title}
                </h3>
                <p className="mt-1 text-sm text-faint" lang="en" dir="ltr" style={{ textAlign: ar ? "right" : "left" }}>
                  {s.creator}
                  {s.date ? ` · ${s.date}` : ""}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{t(s.purpose, lang)}</p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex gap-2.5">
                    <dt className="mt-0.5 shrink-0 text-accent-2" title={ar ? "الترخيص" : "License"}>
                      <IconShield size={16} />
                      <span className="sr-only">{ar ? "الترخيص / إعادة الاستخدام" : "License / reuse"}</span>
                    </dt>
                    <dd className="text-muted">{t(s.license, lang)}</dd>
                  </div>
                  <div className="flex gap-2.5">
                    <dt className="mt-0.5 shrink-0 text-warning" title={ar ? "تنبيه" : "Caution"}>
                      <IconWarning size={16} />
                      <span className="sr-only">{ar ? "تنبيه" : "Caution"}</span>
                    </dt>
                    <dd className="text-muted">{t(s.caution, lang)}</dd>
                  </div>
                </dl>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {s.topics.map((x) => (
                    <span key={x} className="border border-line px-2 py-0.5 text-xs text-faint">
                      {t(topicLabel[x], lang)}
                    </span>
                  ))}
                </div>
                {s.usedIn.length > 0 && (
                  <p className="mt-3 text-xs text-faint">
                    {ar ? "يُستخدم في: " : "Used in: "}
                    <span className="font-mono ltr">{s.usedIn.join(" · ")}</span>
                  </p>
                )}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 mt-6">
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
                    {ar ? "افتح المصدر" : "Open source"} <IconExternal size={15} />
                    <span className="sr-only"> {t(ui.common.opensExternal, lang)}</span>
                  </a>
                  <span className="flex items-center gap-1.5 text-xs text-faint">
                    <IconPending size={14} /> {t(reviewLabel[s.review], lang)} · <span className="ltr">{ACCESSED_ON}</span>
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
