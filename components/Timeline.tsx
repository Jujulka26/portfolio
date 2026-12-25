"use client";

import { useState } from "react";

export type TimelineItem = {
  when: string;
  title: string;
  from: string;
  text: string[];
  tools: string[];
  link?: { label: string; url: string };
};

const SHOWN = 4;

/** Work and Certificates: newest first. A long list starts short and opens on request. */
export function Timeline({ id, heading, items }: { id: string; heading: string; items: TimelineItem[] }) {
  const [all, setAll] = useState(false);
  // One hidden row would take as much space as the button that shows it.
  const long = items.length > SHOWN + 1;

  return (
    <section id={id} className="records">
      <div className="wrap">
        <h2>{heading}</h2>
        <div>
          <ol id={`${id}-list`} className="timeline">
            {items.map((item, i) => (
              <li key={`${item.title} ${item.from} ${item.when}`} hidden={long && !all && i >= SHOWN}>
                <p className="when">{item.when}</p>
                <div>
                  <h3>{item.title}</h3>
                  <p className="from">{item.from}</p>
                  {item.text.map((line) => <p key={line}>{line}</p>)}
                  {item.tools.length > 0 && <p className="tools">{item.tools.join(", ")}</p>}
                  {item.link && (
                    <a className="text-link" href={item.link.url}>
                      {item.link.label}<span className="hidden-text">: {item.title}</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
          {long && (
            <button className="btn quiet more" aria-expanded={all} aria-controls={`${id}-list`} onClick={() => setAll(!all)}>
              {all ? "Show fewer" : `Show all ${items.length}`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
