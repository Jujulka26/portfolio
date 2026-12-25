import { LAMPS, Wall } from "./Wall";
import type { Education as EducationData } from "@/lib/content";

export function Education({ education: { schools } }: { education: EducationData }) {
  return (
    <section id="education">
      <Wall at={LAMPS - 1} />
      <div className="wrap">
        <h2>Education</h2>
        <div className="schools">
          {schools.map((s) => (
            <article key={s.school + s.start}>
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
