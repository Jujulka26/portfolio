"use client";

import { useEffect, useId, useSyncExternalStore } from "react";
import { changeColorMode, currentColorMode, matchBrowserBar, onColorMode, type ColorMode } from "@/lib/color-mode";
import { changeTextSize, currentTextSize, onTextSize } from "@/lib/text-size";

function TextSize() {
  const id = useId();
  const size = useSyncExternalStore(onTextSize, currentTextSize, () => 100);
  return (
    <div className="text-size">
      <label htmlFor={id}>Text size</label>
      <span aria-hidden="true">A</span>
      <input
        id={id}
        type="range"
        min={90}
        max={125}
        step={5}
        value={size}
        aria-valuetext={`${size} percent`}
        onChange={(e) => changeTextSize(Number(e.target.value))}
      />
      <span aria-hidden="true" className="large">A</span>
    </div>
  );
}

const modes: { value: ColorMode; label: string; icon: React.ReactNode }[] = [
  {
    value: "light",
    label: "Light",
    icon: (
      <>
        <circle className="solid" cx="12" cy="12" r="4.6" />
        <path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" />
      </>
    ),
  },
  { value: "dark", label: "Dark", icon: <path className="solid" d="M20.5 14.6A8.8 8.8 0 0 1 9.4 3.5a8.8 8.8 0 1 0 11.1 11.1z" /> },
];

/** Each choice is drawn in its own colors, and the one in use has a frame and a tick. */
function Appearance() {
  const mode = useSyncExternalStore<ColorMode>(onColorMode, currentColorMode, () => "light");
  useEffect(matchBrowserBar, [mode]);
  return (
    <fieldset className="appearance">
      <legend>Appearance</legend>
      {modes.map(({ value, label, icon }) => (
        <label key={value}>
          <input type="radio" name="color-mode" value={value} checked={mode === value} onChange={() => changeColorMode(value)} />
          <span className={value}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
            {label}
            <svg className="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" /></svg>
          </span>
        </label>
      ))}
    </fieldset>
  );
}

/** Text size and appearance, behind a small button in the menu on every page. Both are kept for the next visit. */
export function Settings() {
  return (
    <>
      <button className="settings-button" popoverTarget="settings" aria-label="Settings" title="Settings">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 7.5h7.4M17.6 7.5H21M3 16.5h3.4M13.6 16.5H21" />
          <circle cx="14" cy="7.5" r="3.1" />
          <circle cx="10" cy="16.5" r="3.1" />
        </svg>
      </button>
      <div id="settings" popover="auto">
        <TextSize />
        <Appearance />
      </div>
    </>
  );
}
