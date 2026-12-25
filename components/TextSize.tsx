"use client";

import { useState } from "react";

/** The visitor picks a comfortable reading size and the whole page follows. */
export function TextSize() {
  const [size, setSize] = useState(100);
  return (
    <div className="text-size">
      <label htmlFor="text-size">Text size</label>
      <span aria-hidden="true">A</span>
      <input
        id="text-size"
        type="range"
        min={90}
        max={125}
        step={5}
        value={size}
        aria-valuetext={`${size} percent`}
        onChange={(e) => {
          const next = Number(e.target.value);
          setSize(next);
          document.documentElement.style.fontSize = `${next}%`;
        }}
      />
      <span aria-hidden="true" className="large">A</span>
    </div>
  );
}
