"use client";

import { useId, useState } from "react";
import type { Term } from "@/data/glossary";
import { t, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { IconSearch, IconWarning } from "./icons";

export function GlossarySearch({ terms, lang }: { terms: Term[]; lang: Locale }) {
  const id = useId();
  const ar = lang === "ar";
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const list = terms
    .filter((x) => !query || `${x.term.en} ${x.term.ar} ${x.definition.en} ${x.definition.ar} ${x.id}`.toLowerCase().includes(query))
    .sort((a, b) => t(a.term, lang).localeCompare(t(b.term, lang), lang));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4 border-y border-line py-6">
        <div className="relative w-full max-w-md">
          <label htmlFor={`${id}-q`} className="sr-only">
            {ar ? "ابحث بالعربية أو بالإنجليزية" : "Search in English or Arabic"}
          </label>
          <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-faint">
            <IconSearch size={18} />
          </span>
          <input
            id={`${id}-q`}
            type="search"
            value={q}
            placeholder={ar ? "ابحث بالعربية أو بالإنجليزية…" : "Search in English or Arabic…"}
            onChange={(e) => setQ(e.target.value)}
            className="field ps-10"
          />
        </div>
        <p className="ms-auto font-mono text-xs text-faint" aria-live="polite">
          <span className="ltr">{list.length}</span> {t(ui.common.results, lang)}
        </p>
      </div>
      {list.length === 0 && <p className="mt-8 text-muted">{t(ui.common.noResults, lang)}</p>}
      <dl className="mt-4">
        {list.map((x) => (
          <div key={x.id} id={x.id} className="grid scroll-mt-24 gap-3 border-b border-line py-7 md:grid-cols-[280px_1fr] md:gap-10">
            <dt>
              <span className="block font-display text-[1.6rem] leading-tight">{t(x.term, lang)}</span>
              <span lang={ar ? "en" : "ar"} className="mt-1 block text-lg text-accent">
                {ar ? x.term.en : x.term.ar}
              </span>
              <span className="eyebrow mt-3 flex flex-wrap gap-x-3">
                <span className="ltr">{x.id}</span>
                <span>{x.context}</span>
                <span>{ar ? "مسودة" : "Draft"}</span>
              </span>
            </dt>
            <dd className="leading-relaxed text-muted">
              {t(x.definition, lang)}
              {x.note && (
                <p className="mt-3 flex gap-2 text-sm text-warning">
                  <IconWarning size={16} className="mt-0.5 shrink-0" />
                  {t(x.note, lang)}
                </p>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
