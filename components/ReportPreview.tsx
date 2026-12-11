import { analyticOrbit } from "@/models/orbit/orbit";
import { LogoMark } from "./brand/LogoMark";
import type { Locale } from "@/lib/i18n";

/** A small, real-looking page of the M001 mission report (values from the model). */
export function ReportPreview({ lang }: { lang: Locale }) {
  const ar = lang === "ar";
  const tr = (en: string, a: string) => (ar ? a : en);
  const runs = [1, 1.2, 1.6].map((f) => ({ f, a: analyticOrbit({ mu: 1, r0: 1, f }) }));
  const e12 = analyticOrbit({ mu: 1, r0: 1, f: 1.2 });
  const a = e12.a!;
  const b = a * Math.sqrt(1 - e12.e * e12.e);
  const S = 32;
  const cx = 150 - a * e12.e * S; // ellipse centre (focus at 150)

  return (
    <div className="relative mx-auto w-full max-w-[360px]" aria-hidden="true">
      {/* sheet underneath */}
      <div className="paper absolute inset-0 translate-x-3 translate-y-2 rotate-[3deg] border border-zinc-200 shadow-sm" />
      {/* top sheet */}
      <div className="paper relative -rotate-[1.5deg] border border-zinc-200 p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,.45)]" dir={ar ? "rtl" : "ltr"}>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[10px] font-semibold text-ink ltr" lang="en">
            <LogoMark size={14} /> Astra Lab
          </span>
          <span className="text-[9px] text-faint">{tr("Mission report", "تقرير مهمة")}</span>
        </div>
        <p className="mt-4 text-[17px] font-semibold leading-tight tracking-tight text-ink">{tr("Orbit Investigator", "محقّق المدارات")}</p>
        <div className="mt-1 h-px bg-zinc-900" />

        <p className="mt-3 text-[9px] font-semibold text-ink">{tr("1 · Question", "1 · السؤال")}</p>
        <p className="mt-0.5 text-[9px] leading-snug text-muted">
          {tr("How does sideways launch speed change the path around a star?", "كيف تغيّر سرعة الإطلاق الجانبية المسار حول نجم؟")}
        </p>

        <p className="mt-3 text-[9px] font-semibold text-ink">{tr("5 · Evidence", "5 · الأدلة")}</p>
        <div className="mt-1.5 grid grid-cols-[100px_1fr] gap-3">
          <svg viewBox="0 0 200 140" className="w-full rounded-sm border border-zinc-200 bg-white">
            <ellipse cx={cx} cy="70" rx={a * S} ry={b * S} fill="none" stroke="#09090b" strokeWidth="2.4" />
            <circle cx={150} cy="70" r="6" fill="#6d28d9" />
            <circle cx={150 + S} cy="70" r="3.5" fill="#fff" stroke="#09090b" strokeWidth="1.6" />
          </svg>
          <table className="w-full self-start text-[8.5px]" dir="ltr">
            <thead>
              <tr className="border-b border-zinc-900 text-start">
                <th className="py-0.5 text-start font-medium">f</th>
                <th className="py-0.5 text-start font-medium">ε</th>
                <th className="py-0.5 text-start font-medium">{tr("orbit", "المدار")}</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {runs.map(({ f, a: an }) => (
                <tr key={f} className="border-b border-zinc-200">
                  <td className="py-0.5">{f.toFixed(2)}</td>
                  <td className="py-0.5">{an.energy.toFixed(2)}</td>
                  <td className="py-0.5 font-sans">{an.classification === "bound" ? tr("bound", "مقيّد") : tr("escapes", "يفلت")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-[9px] font-semibold text-ink">{tr("7 · Conclusion", "7 · الاستنتاج")}</p>
        <p className="mt-0.5 rounded-sm bg-zinc-100 px-2 py-1.5 text-[9px] leading-snug text-ink">
          {tr("Below f ≈ 1.41 the energy stays negative and the orbit is bound (runs 1–2); above it, the body escapes (run 3).", "تحت f ≈ 1.41 تبقى الطاقة سالبة والمدار مقيّد (التجربتان 1–2)؛ وفوقها يفلت الجسم (التجربة 3).")}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-zinc-200 pt-2 text-[7.5px] text-faint">
          <span>{tr("Simulated · model units", "محاكاة · وحدات نموذج")}</span>
          <span className="flex gap-1">
            {[0, 1, 2, 3].map((k) => (
              <span key={k} className={`inline-block h-2 w-2 border border-zinc-400 ${k === 2 ? "bg-zinc-900" : ""}`} />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
