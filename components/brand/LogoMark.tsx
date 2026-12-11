/**
 * ASTRA LAB mark — "Λ with a star".
 * One open Λ: the A of Astra without its crossbar; also λ (lambda, the symbol
 * for wavelength) and a telescope tripod. A single star-point sits in the
 * opening where the crossbar would be — the thing being observed.
 * 32-unit grid. Ink follows the theme; the star is the only colour.
 */
export const MARK = {
  left: { x: 5, y: 27 },
  apex: { x: 16, y: 5 },
  right: { x: 27, y: 27 },
  star: { x: 16, y: 20.6, r: 3.4 }, // centred in the opening; ≥ 6.9 from each stroke centre-line (needs r + stroke/2 = 5.1)
  stroke: 3.4,
};

export const LAMBDA_PATH = `M${MARK.left.x} ${MARK.left.y}L${MARK.apex.x} ${MARK.apex.y}L${MARK.right.x} ${MARK.right.y}`;

/** Four-point star path (kept for illustrations). */
export const STAR_PATH = (cx: number, cy: number, r: number) =>
  `M${cx} ${cy - r}C${cx + r * 0.12} ${cy - r * 0.28} ${cx + r * 0.28} ${cy - r * 0.12} ${cx + r} ${cy}C${cx + r * 0.28} ${cy + r * 0.12} ${cx + r * 0.12} ${cy + r * 0.28} ${cx} ${cy + r}C${cx - r * 0.12} ${cy + r * 0.28} ${cx - r * 0.28} ${cy + r * 0.12} ${cx - r} ${cy}C${cx - r * 0.28} ${cy - r * 0.12} ${cx - r * 0.12} ${cy - r * 0.28} ${cx} ${cy - r}Z`;

export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" className={className}>
      <path d={LAMBDA_PATH} fill="none" stroke="var(--text)" strokeWidth={MARK.stroke} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={MARK.star.x} cy={MARK.star.y} r={MARK.star.r} fill="var(--star)" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`whitespace-nowrap text-[16px] font-semibold tracking-[-0.03em] text-ink ltr ${className}`} lang="en">
      Astra<span className="ms-[0.28em] font-normal text-faint">Lab</span>
    </span>
  );
}
