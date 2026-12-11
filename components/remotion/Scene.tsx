"use client";

import { Player, type PlayerRef } from "@remotion/player";
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import {
  HRScene,
  ICON,
  IconExplain,
  IconExplore,
  IconInvestigate,
  IconLearn,
  LOGO_REVEAL,
  LogoReveal,
  ORBIT_SYSTEM,
  OrbitScene,
  OrbitSystem,
  SCENE,
  SkyDomeScene,
  TransitScene,
} from "./compositions";

type Spec = { component: ComponentType; durationInFrames: number; fps: number; width: number; height: number; poster: number; loop: boolean };

const SCENES = {
  "logo-reveal": { component: LogoReveal, ...LOGO_REVEAL, poster: LOGO_REVEAL.durationInFrames - 1, loop: false },
  "orbit-system": { component: OrbitSystem, ...ORBIT_SYSTEM, poster: 120, loop: true },
  LP01: { component: SkyDomeScene, ...SCENE, poster: 80, loop: true },
  LP02: { component: OrbitScene, ...SCENE, poster: 60, loop: true },
  LP03: { component: TransitScene, ...SCENE, poster: 140, loop: true },
  M001: { component: OrbitScene, ...SCENE, poster: 60, loop: true },
  M002: { component: HRScene, ...SCENE, poster: 150, loop: true },
  M003: { component: TransitScene, ...SCENE, poster: 140, loop: true },
  "icon-learn": { component: IconLearn, ...ICON, poster: 20, loop: true },
  "icon-explore": { component: IconExplore, ...ICON, poster: 30, loop: true },
  "icon-investigate": { component: IconInvestigate, ...ICON, poster: 60, loop: true },
  "icon-explain": { component: IconExplain, ...ICON, poster: 80, loop: true },
} satisfies Record<string, Spec>;

export type SceneId = keyof typeof SCENES;

/**
 * Plays a Remotion composition inline.
 * - Renders `fallback` (a static SVG) on the server and until mounted.
 * - Plays only while visible; pauses off-screen to save battery.
 * - Respects "reduce motion": shows a still frame instead of animating.
 */
export function Scene({
  id,
  label,
  className = "",
  fallback,
  playOnce = false,
}: {
  id: SceneId;
  label?: string;
  className?: string;
  fallback?: ReactNode;
  playOnce?: boolean;
}) {
  const spec: Spec = SCENES[id];
  const ref = useRef<PlayerRef>(null);
  const box = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [reduce, setReduce] = useState(false);
  // One-shot scenes (e.g. the logo reveal) mount only once visible and then autoplay,
  // so the static fallback shows until then and the animation is never missed.
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    setMounted(true);
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!mounted || reduce || !box.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (playOnce) {
          if (entry.isIntersecting) {
            setSeen(true);
            io.disconnect();
          }
          return;
        }
        const p = ref.current;
        if (!p) return;
        if (entry.isIntersecting) p.play();
        else p.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(box.current);
    return () => io.disconnect();
  }, [mounted, reduce, playOnce]);

  const showPlayer = mounted && (!playOnce || seen || reduce);

  return (
    <div
      ref={box}
      // Animation canvases are always laid out left-to-right; in RTL pages the Player
      // would otherwise offset its scaled canvas outside the box.
      dir="ltr"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
      style={{ aspectRatio: `${spec.width} / ${spec.height}` }}
    >
      {showPlayer ? (
        <div aria-hidden="true" className="h-full w-full">
          <Player
            ref={ref}
            component={spec.component}
            durationInFrames={spec.durationInFrames}
            fps={spec.fps}
            compositionWidth={spec.width}
            compositionHeight={spec.height}
            style={{ width: "100%", height: "100%" }}
            loop={spec.loop && !playOnce}
            autoPlay={playOnce && !reduce}
            initialFrame={reduce ? spec.poster : 0}
            moveToBeginningWhenEnded={false}
            controls={false}
            clickToPlay={false}
            doubleClickToFullscreen={false}
            spaceKeyToPlayOrPause={false}
            // These scenes are silent: no shared audio tags and muted, so the
            // browser autoplay policy doesn't block playback until a click.
            numberOfSharedAudioTags={0}
            initiallyMuted
            acknowledgeRemotionLicense
          />
        </div>
      ) : (
        <div className="grid h-full w-full place-items-center">{fallback}</div>
      )}
    </div>
  );
}
