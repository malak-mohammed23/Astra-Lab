import type { Lesson } from "./observing-the-sky.ts";
import { observingTheSky } from "./observing-the-sky.ts";
import { earthsRotation } from "./earths-rotation.ts";
import { celestialCoordinates } from "./celestial-coordinates.ts";
import { solarSystemScale } from "./solar-system-scale.ts";
import { starsNebulaeGalaxies } from "./stars-nebulae-galaxies.ts";

export type { Lesson };

/** All written lessons, in path order. */
export const lessons: Lesson[] = [observingTheSky, earthsRotation, celestialCoordinates, solarSystemScale, starsNebulaeGalaxies];

export const getLesson = (slug: string) => lessons.find((l) => l.slug === slug);

/** Previous and next lesson in the same path. */
export function neighbours(lesson: Lesson): { prev?: Lesson; next?: Lesson } {
  const inPath = lessons.filter((l) => l.pathSlug === lesson.pathSlug).sort((a, b) => a.number - b.number);
  const i = inPath.findIndex((l) => l.slug === lesson.slug);
  return { prev: inPath[i - 1], next: inPath[i + 1] };
}
