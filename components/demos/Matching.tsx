"use client";

import { useState, type CSSProperties } from "react";
import { counselors, needs, rank } from "@/lib/matching";

export function Matching() {
  const [picked, setPicked] = useState([0, 2, 0]);
  const order = rank(picked);
  const best = order[0];

  return (
    <div className="matching">
      {needs.map((need, i) => (
        <fieldset key={need.label}>
          <legend>{need.label}</legend>
          <div>
            {need.options.map((option, value) => (
              <label key={option}>
                <input
                  type="radio"
                  name={need.label}
                  checked={picked[i] === value}
                  onChange={() => setPicked(picked.map((old, j) => (j === i ? value : old)))}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <p className="hidden-text" aria-live="polite">Best match: {counselors[best.index].name}, {best.score}%</p>
      <ul>
        {counselors.map((c, index) => {
          const place = order.findIndex((o) => o.index === index);
          return (
            <li key={c.name} className={place === 0 ? "best" : undefined} style={{ "--place": place } as CSSProperties}>
              <span><strong>{c.name}</strong><small>{c.about}</small></span>
              <b>{order[place].score}%</b>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
