"use client";

import { useId } from "react";
import { t, type L, type Locale } from "@/lib/i18n";
import { IconLock, IconPencil, IconPrint } from "../icons";
import { printElement } from "@/lib/print";

/** Student observation record — styled like a logbook page. Nothing is stored. */
export function ObservationRecord({ fields, lang }: { fields: { id: string; label: L }[]; lang: Locale }) {
  const id = useId();
  const ar = lang === "ar";
  return (
    <form className="rounded-2xl overflow-hidden border border-line bg-surface/40" onSubmit={(e) => e.preventDefault()}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4">
        <h3 className="flex items-center gap-2.5 font-display text-xl">
          <span className="text-accent">
            <IconPencil size={19} />
          </span>
          {ar ? "سجل الملاحظة" : "Observation log"}
        </h3>
        <p className="flex items-center gap-1.5 text-xs text-faint">
          <IconLock size={14} />
          {ar ? "لا يُحفظ شيء — اطبعه أو احفظه PDF" : "Nothing is stored — print or save as PDF"}
        </p>
      </div>
      <div className="grid gap-x-6 gap-y-5 p-6 sm:grid-cols-2">
        {fields.map((f) => {
          const long = f.id === "observed" || f.id === "inferred";
          return (
            <div key={f.id} className={long ? "sm:col-span-2" : ""}>
              <label htmlFor={`${id}-${f.id}`} className="eyebrow">
                {t(f.label, lang)}
              </label>
              {long ? (
                <textarea id={`${id}-${f.id}`} rows={3} className="field mt-2" />
              ) : (
                <input id={`${id}-${f.id}`} type="text" className="field mt-2" />
              )}
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-4">
        <p className="text-xs text-faint">
          {ar ? "اكتب المدينة أو المنطقة فقط — لا عنوانًا دقيقًا." : "Write a city or area only — never a precise address."}
        </p>
        <button
          type="button"
          onClick={(e) => printElement(e.currentTarget.closest("form"))}
          className="no-print inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2 text-sm hover:bg-bg-2 hover:text-ink"
        >
          <IconPrint size={16} /> {ar ? "اطبع / احفظ PDF" : "Print / save as PDF"}
        </button>
      </div>
    </form>
  );
}
