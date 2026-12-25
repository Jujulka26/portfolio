const KEY = "text-size";
const CHANGED = "text-size-changed";

/** Runs before the page is drawn, so a kept size never makes the text jump. */
export const keepTextSize = `try{var s=+localStorage.getItem("${KEY}");if(s>=90&&s<=125)document.documentElement.style.fontSize=s+"%"}catch(e){}`;

export const currentTextSize = () => parseInt(document.documentElement.style.fontSize) || 100;

export function onTextSize(update: () => void) {
  window.addEventListener(CHANGED, update);
  return () => window.removeEventListener(CHANGED, update);
}

export function changeTextSize(size: number) {
  document.documentElement.style.fontSize = `${size}%`;
  window.dispatchEvent(new Event(CHANGED));
  try {
    localStorage.setItem(KEY, String(size));
  } catch {
    // Storage can be switched off. The size still changes for this visit.
  }
}
