"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/content/lessons/observing-the-sky";
import { t, type Locale } from "@/lib/i18n";
import { IconCheck, IconClose, IconReset } from "../icons";

export function Quiz({ questions, lang }: { questions: QuizQuestion[]; lang: Locale }) {
  const [answers, setAnswers] = useState<Record<string, number | undefined>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const ar = lang === "ar";
  const letters = ar ? ["أ", "ب", "ج", "د"] : ["A", "B", "C", "D"];

  const done = questions.filter((q) => checked[q.id]).length;
  const correct = questions.filter((q) => checked[q.id] && answers[q.id] === q.correct).length;

  return (
    <div>
      {/* Score track */}
      <div className="mb-6 flex items-center gap-4" aria-live="polite">
        <div className="flex gap-1.5" aria-hidden="true">
          {questions.map((q) => {
            const c = checked[q.id];
            const ok = c && answers[q.id] === q.correct;
            return <span key={q.id} className={`h-1.5 w-8 ${!c ? "bg-line-strong" : ok ? "bg-success" : "bg-warning"}`} />;
          })}
        </div>
        <p className="font-mono text-xs text-faint">
          {ar ? `${correct} صحيحة من ${done} · المجموع ${questions.length}` : `${correct} correct of ${done} checked · ${questions.length} total`}
        </p>
      </div>

      <div className="space-y-5">
        {questions.map((q, qi) => {
          const chosen = answers[q.id];
          const isChecked = checked[q.id];
          const isRight = isChecked && chosen === q.correct;
          return (
            <fieldset key={q.id} className="border border-line bg-surface/40 p-6">
              <legend className="sr-only">
                {ar ? "السؤال" : "Question"} {qi + 1}
              </legend>
              <p className="flex gap-4 font-display text-xl leading-snug">
                <span className="font-mono text-xs text-accent ltr" style={{ paddingTop: "0.45em" }}>
                  Q{qi + 1}
                </span>
                {t(q.prompt, lang)}
              </p>
              <div className="mt-5 grid gap-2">
                {q.options.map((o, oi) => {
                  const sel = chosen === oi;
                  let state = "border-line hover:border-line-strong";
                  if (isChecked && oi === q.correct) state = "border-success/70 bg-success/[0.07]";
                  else if (isChecked && sel) state = "border-danger/70 bg-danger/[0.07]";
                  else if (sel) state = "border-accent bg-accent/[0.07]";
                  return (
                    <label key={oi} className={`flex cursor-pointer items-center gap-3 border px-4 py-3 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--focus)] text-[0.95rem] transition-colors ${state}`}>
                      <input
                        type="radio"
                        name={q.id}
                        className="sr-only"
                        checked={sel}
                        onChange={() => {
                          setAnswers((a) => ({ ...a, [q.id]: oi }));
                          setChecked((c) => ({ ...c, [q.id]: false }));
                        }}
                      />
                      <span
                        aria-hidden="true"
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border font-mono text-xs ${
                          sel ? "border-accent bg-accent text-accent-ink" : "border-line-strong text-muted"
                        }`}
                      >
                        {letters[oi]}
                      </span>
                      <span className="flex-1">{t(o, lang)}</span>
                      {isChecked && oi === q.correct && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
                          <IconCheck size={15} /> {ar ? "الصحيحة" : "correct"}
                        </span>
                      )}
                      {isChecked && sel && oi !== q.correct && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-danger">
                          <IconClose size={14} /> {ar ? "اختيارك" : "your choice"}
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={chosen === undefined}
                  onClick={() => setChecked((c) => ({ ...c, [q.id]: true }))}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2 text-sm font-medium text-accent-ink hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <IconCheck size={16} /> {ar ? "تحقّق" : "Check"}
                </button>
                {isChecked && (
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers((a) => ({ ...a, [q.id]: undefined }));
                      setChecked((c) => ({ ...c, [q.id]: false }));
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2 text-sm hover:border-accent"
                  >
                    <IconReset size={15} /> {ar ? "حاول مرة أخرى" : "Try again"}
                  </button>
                )}
              </div>
              <div aria-live="polite">
                {isChecked && (
                  <div className={`mt-4 border-s-2 py-1 ps-4 text-sm ${isRight ? "border-success" : "border-warning"}`}>
                    <p className={`flex items-center gap-1.5 font-medium ${isRight ? "text-success" : "text-warning"}`}>
                      {isRight ? <IconCheck size={16} /> : <IconClose size={15} />}
                      {isRight ? (ar ? "صحيح." : "Correct.") : ar ? "ليس تمامًا." : "Not quite."}
                    </p>
                    <p className="mt-1 leading-relaxed text-muted">{t(q.explanation, lang)}</p>
                  </div>
                )}
              </div>
            </fieldset>
          );
        })}
      </div>
      <p className="mt-5 text-xs text-faint">
        {ar ? "لا تُحفظ النتائج ولا تُرسل إلى أي مكان." : "Results are not saved or sent anywhere."}
      </p>
    </div>
  );
}
