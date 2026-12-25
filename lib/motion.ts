/** True when the visitor asked their device for less movement. Call it in the browser only. */
export const prefersLessMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
