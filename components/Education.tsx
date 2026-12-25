"use client";

import { useState, type CSSProperties } from "react";
import type { Education as EducationData } from "@/lib/content";

export function Education({ education: { schools, years } }: { education: EducationData }) {
  const first = Math.min(...schools.map((s) => s.start));
  const last = Math.max(...schools.map((s) => s.end ?? s.start), ...years.map((y) => y.year));
  const [year, setYear] = useState(last);
  const attended = schools.filter((s) => year >= s.start && year <= (s.end ?? last));
  const story = years.find((y) => y.year === year)?.text ?? attended.map((s) => `${s.course}, ${s.school}.`).join(" ");
  const progress = last > first ? (year - first) / (last - first) : 1;

  return (
    <section id="education">
      <div className="wrap">
        <h2>Education</h2>
        {last > first && (
          <div className="years">
            <input
              type="range"
              min={first}
              max={last}
              value={year}
              aria-label="Year"
              aria-valuetext={`${year}. ${story}`}
              style={{ "--progress": progress } as CSSProperties}
              onChange={(e) => setYear(Number(e.target.value))}
            />
            <div aria-hidden="true">
              {Array.from({ length: last - first + 1 }, (_, i) => first + i).map((y) => (
                <span key={y} className={y === year ? "now" : undefined}>{y}</span>
              ))}
            </div>
          </div>
        )}
        <p className="story">{story}</p>
        <div className="schools">
          {schools.map((s) => (
            <article key={s.school + s.start} className={attended.includes(s) ? "lit" : undefined}>
              {s.cgpa && <p className="number">{s.cgpa}<small>CGPA</small></p>}
              <h3>{s.school}</h3>
              <p>{s.course}</p>
              {s.notes.map((note) => <p key={note}>{note}</p>)}
              <p>{s.start} to {s.end ?? "now"}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
