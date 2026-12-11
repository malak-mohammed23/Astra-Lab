import { Emblem } from "./Emblem";
import { Scene } from "./remotion/Scene";

type Id = "LP01" | "LP02" | "LP03" | "M001" | "M002" | "M003";

const labels: Record<Id, { en: string; ar: string }> = {
  LP01: { en: "Animation: a star rising and setting across the sky dome, with its altitude", ar: "رسم متحرك: نجم يشرق ويغرب عبر قبة السماء مع ارتفاعه الزاوي" },
  LP02: { en: "Animation: a planet on an elliptical orbit, moving fastest near its star", ar: "رسم متحرك: كوكب على مدار إهليلجي، أسرع ما يكون قرب نجمه" },
  LP03: { en: "Animation: a planet crossing its star while the light curve dips", ar: "رسم متحرك: كوكب يعبر أمام نجمه بينما ينخفض منحنى الضوء" },
  M001: { en: "Animation: a planet on an elliptical orbit, moving fastest near its star", ar: "رسم متحرك: كوكب على مدار إهليلجي، أسرع ما يكون قرب نجمه" },
  M002: { en: "Illustration (not real stars): points forming an H–R diagram pattern", ar: "رسم توضيحي (ليست نجومًا حقيقية): نقاط تشكّل نمط مخطط H–R" },
  M003: { en: "Animation: a planet crossing its star while the light curve dips", ar: "رسم متحرك: كوكب يعبر أمام نجمه بينما ينخفض منحنى الضوء" },
};

/** Animated (Remotion) illustration for a path or mission, with the static emblem as fallback. */
export function LiveEmblem({ id, size = 200, lang = "en", className = "" }: { id: Id; size?: number; lang?: "en" | "ar"; className?: string }) {
  return (
    <div className={className} style={{ width: size, maxWidth: "100%" }}>
      <Scene id={id} label={labels[id][lang]} fallback={<Emblem id={id} size={Math.round(size * 0.8)} />} />
    </div>
  );
}
