import type { CSSProperties } from "react";

/** The theme has the same wall lit from six places, left to right. */
export const LAMPS = 6;

/** The lit wall behind a section. `at` runs from 0 (lamp on the left) to 5 (right).
    A wall that moves keeps every picture ready and blends the two nearest. */
export function Wall({ at, moving = false }: { at: number; moving?: boolean }) {
  return (
    <div className={moving ? "backdrop wall moving" : "backdrop wall"} aria-hidden="true">
      {Array.from({ length: LAMPS }, (_, i) => ({ i, light: Math.max(0, 1 - Math.abs(at - i)) }))
        .filter(({ light }) => moving || light > 0)
        .map(({ i, light }) => <i key={i} data-lamp={i + 1} style={{ opacity: light } as CSSProperties} />)}
    </div>
  );
}
