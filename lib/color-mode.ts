export type ColorMode = "light" | "dark";

const KEY = "color-mode";
const CHANGED = "color-mode-changed";

/** Runs before the page is drawn, so a kept dark page never flashes light. */
export const keepColorMode = `try{if(localStorage.getItem("${KEY}")=="dark")document.documentElement.dataset.mode="dark"}catch(e){}`;

export const currentColorMode = (): ColorMode => (document.documentElement.dataset.mode === "dark" ? "dark" : "light");

export function onColorMode(update: () => void) {
  window.addEventListener(CHANGED, update);
  return () => window.removeEventListener(CHANGED, update);
}

export function changeColorMode(mode: ColorMode) {
  document.documentElement.dataset.mode = mode;
  window.dispatchEvent(new Event(CHANGED));
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    // Storage can be switched off. The colors still change for this visit.
  }
}

/** The browser's own bar on a phone takes the color of the page. */
export function matchBrowserBar() {
  let bar = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!bar) {
    bar = document.createElement("meta");
    bar.name = "theme-color";
    document.head.append(bar);
  }
  bar.content = getComputedStyle(document.body).backgroundColor;
}
