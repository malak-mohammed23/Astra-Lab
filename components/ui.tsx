import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { href, t, type L, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { sourceById, ACCESSED_ON } from "@/data/sources";
import {
  IconArrow,
  IconCheck,
  IconExternal,
  IconInfo,
  IconObserved,
  IconPending,
  IconProgress,
  IconSimulated,
  IconWarning,
} from "./icons";

/* ───────── Status badge: icon + text, never colour alone ───────── */
type Tone = "ok" | "work" | "plan" | "warn" | "sim" | "obs";
const toneClass: Record<Tone, string> = {
  ok: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300",
  work: "border-line bg-surface-2 text-ink",
  plan: "border-line bg-bg-2 text-faint",
  warn: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300",
  sim: "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-900 dark:bg-violet-950/50 dark:text-violet-300",
  obs: "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900 dark:bg-sky-950/50 dark:text-sky-300",
};
const toneIcon: Record<Tone, ComponentType<{ size?: number }>> = {
  ok: IconCheck,
  work: IconProgress,
  plan: IconPending,
  warn: IconWarning,
  sim: IconSimulated,
  obs: IconObserved,
};

export function Badge({ tone, children }: { tone: Tone; children: ReactNode }) {
  const Icon = toneIcon[tone];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium leading-none ${toneClass[tone]}`}>
      <Icon size={12} />
      {children}
    </span>
  );
}

export function StatusBadge({ status, lang }: { status: keyof typeof ui.status; lang: Locale }) {
  const tone: Tone = status === "available" ? "ok" : status === "prototype" ? "work" : status === "planned" ? "plan" : "warn";
  return <Badge tone={tone}>{t(ui.status[status], lang)}</Badge>;
}

export function DataKindBadge({ kind, lang }: { kind: "simulated" | "observed" | "synthetic"; lang: Locale }) {
  return <Badge tone={kind === "observed" ? "obs" : "sim"}>{t(ui.dataKind[kind], lang)}</Badge>;
}

/** Segmented meter of published units (publication status, not learner progress). */
export function PublishMeter({ done, total, label }: { done: number; total: number; label: string }) {
  return (
    <span className="inline-flex items-center gap-2.5" title={label}>
      <span className="flex gap-1" aria-hidden="true">
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className={`h-1.5 w-5 rounded-full ${i < done ? "bg-ink" : "bg-surface-2"}`} />
        ))}
      </span>
      <span className="font-mono text-xs text-faint ltr">
        {done}/{total}
      </span>
      <span className="sr-only">{label}</span>
    </span>
  );
}

/* ───────── Layout primitives ───────── */
export function PageHeader({
  eyebrow,
  title,
  lead,
  icon: Icon,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  icon?: ComponentType<{ size?: number }>;
  children?: ReactNode;
}) {
  return (
    <header className="relative mb-14 max-w-3xl">
      {eyebrow && (
        <p className="mb-4 text-sm font-medium text-faint">{eyebrow}</p>
      )}
      <h1 className="font-display text-[2.4rem] leading-[1.1] text-ink sm:text-5xl">{title}</h1>
      {lead && <p className="mt-5 max-w-2xl text-base leading-relaxed text-faint md:text-lg">{lead}</p>}
      {children}
    </header>
  );
}

/** Section heading with an optional index and trailing action. */
export function SectionHeading({ index, title, id, action }: { index?: string; title: string; id?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <h2 id={id} className="flex items-baseline gap-3 font-display text-2xl leading-tight sm:text-3xl">
        {index && <span className="font-mono text-sm font-normal text-faint ltr">{index}</span>}
        {title}
      </h2>
      {action}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-surface p-5 sm:p-6 ${className}`}>{children}</div>;
}

export function Callout({ tone = "info", title, children }: { tone?: "info" | "warn" | "sim"; title: string; children: ReactNode }) {
  const map = {
    info: { cls: "border-sky-200 bg-sky-50/60 dark:border-sky-900 dark:bg-sky-950/30", Icon: IconInfo, ic: "text-sky-600 dark:text-sky-400" },
    warn: { cls: "border-amber-200 bg-amber-50/70 dark:border-amber-900 dark:bg-amber-950/30", Icon: IconWarning, ic: "text-amber-600 dark:text-amber-400" },
    sim: { cls: "border-violet-200 bg-violet-50/60 dark:border-violet-900 dark:bg-violet-950/30", Icon: IconSimulated, ic: "text-violet-600 dark:text-violet-400" },
  }[tone];
  const { Icon } = map;
  return (
    <aside className={`rounded-xl border p-4 sm:p-5 ${map.cls}`}>
      <p className="flex items-center gap-2 text-sm font-semibold text-ink">
        <span className={map.ic}>
          <Icon size={16} />
        </span>
        {title}
      </p>
      <div className="mt-1.5 text-sm leading-relaxed text-muted">{children}</div>
    </aside>
  );
}

export function ButtonLink({
  to,
  lang,
  children,
  variant = "primary",
  icon = true,
}: {
  to: string;
  lang: Locale;
  children: ReactNode;
  variant?: "primary" | "ghost";
  icon?: boolean;
}) {
  const cls =
    variant === "primary"
      ? "bg-accent text-accent-ink hover:opacity-90"
      : "border border-line text-muted hover:bg-bg-2 hover:text-ink";
  return (
    <Link href={href(lang, to)} className={`group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all ${cls}`}>
      {children}
      {icon && <IconArrow size={16} className="transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />}
    </Link>
  );
}

export function ExternalLink({ url, lang, children, className = "" }: { url: string; lang: Locale; children: ReactNode; className?: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1 font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink ${className}`}
    >
      {children}
      <IconExternal size={14} />
      <span className="sr-only"> {t(ui.common.opensExternal, lang)}</span>
    </a>
  );
}

/** Arrow that points forward in reading direction. */
export function Fwd() {
  return <IconArrow size={16} className="inline-block align-[-3px]" />;
}

/* ───────── Citations ───────── */
export function SourceList({ ids, lang, title }: { ids: string[]; lang: Locale; title?: string }) {
  const items = ids.map(sourceById).filter((s): s is NonNullable<typeof s> => Boolean(s));
  if (!items.length) return null;
  return (
    <section aria-labelledby="sources-h" className="mt-20 border-t border-line pt-8">
      <h2 id="sources-h" className="text-sm font-semibold text-ink">
        {title ?? t(ui.common.sources, lang)}
      </h2>
      <ol className="mt-4 grid gap-x-10 gap-y-4 text-sm md:grid-cols-2">
        {items.map((s) => (
          <li key={s.id} className="flex gap-3 text-faint">
            <span className="mt-0.5 font-mono text-xs text-faint ltr">[{s.id}]</span>
            <span>
              <span className="font-medium text-ink">{s.title}</span> — {s.creator}
              {s.date ? ` (${s.date})` : ""}.{" "}
              <ExternalLink url={s.url} lang={lang}>
                {lang === "ar" ? "الرابط" : "Link"}
              </ExternalLink>
              <span className="mt-0.5 block text-xs">
                {t(ui.common.accessed, lang)}: <span className="ltr">{ACCESSED_ON}</span> · {t(s.license, lang)}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Breadcrumb({ lang, items }: { lang: Locale; items: { label: L | string; to?: string }[] }) {
  return (
    <nav aria-label={lang === "ar" ? "مسار التنقل" : "Breadcrumb"} className="mb-8 text-sm text-faint">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className="text-line-strong">/</span>}
            {it.to ? (
              <Link href={href(lang, it.to)} className="transition-colors hover:text-ink">
                {typeof it.label === "string" ? it.label : t(it.label, lang)}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {typeof it.label === "string" ? it.label : t(it.label, lang)}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Small labelled metadata item with an icon. */
export function Meta({ icon: Icon, label, children }: { icon: ComponentType<{ size?: number }>; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface-2 text-ink">
        <Icon size={16} />
      </span>
      <div>
        <p className="text-xs font-medium text-faint">{label}</p>
        <div className="mt-0.5 text-sm text-ink">{children}</div>
      </div>
    </div>
  );
}
