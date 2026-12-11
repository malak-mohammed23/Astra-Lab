import { EmblemData, EmblemHR, EmblemOrbit, EmblemSkyMap, EmblemTransit } from "./icons";

const map = {
  LP01: EmblemSkyMap,
  LP02: EmblemOrbit,
  LP03: EmblemData,
  M001: EmblemOrbit,
  M002: EmblemHR,
  M003: EmblemTransit,
} as const;

export function Emblem({ id, size = 120, className = "" }: { id: keyof typeof map; size?: number; className?: string }) {
  const E = map[id];
  return <E size={size} className={`text-ink/80 ${className}`} />;
}

export const roman = (n: number) => ["I", "II", "III", "IV", "V", "VI"][n - 1] ?? String(n);
