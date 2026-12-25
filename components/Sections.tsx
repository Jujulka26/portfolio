import Image from "next/image";
import type { Project } from "@/lib/content";
import { publicFile } from "@/lib/site";

/** The three things worth remembering about a project, how it works, then any result that needs more room, then its tools. */
export function Sections({ project }: { project: Project }) {
  return (
    <div className="sections">
      <div className="wrap">
        <ol className="three">
          {project.highlights.map(({ skill, heading, text, picture, facts }) => (
            <li key={heading}>
              <div className="frame">
                {picture && <Image src={publicFile(picture.src)} alt={picture.alt} width={picture.width} height={picture.height} />}
                {facts && (
                  <dl>
                    {facts.map(({ value, label }) => (
                      <div key={value} className={/^\d+%$/.test(value) ? "large" : undefined}>
                        <dt>{value}</dt>
                        <dd>{label}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
              <div>
                <p className="skill">{skill}</p>
                <h2>{heading}</h2>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <h2>How it works</h2>
        <ol className="steps">
          {project.steps.map(({ name, text }) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        {project.sections.map(({ heading, text, note, columns, rows, strong, bars, outcomes }) => (
          <section key={heading}>
            <div>
              <h2>{heading}</h2>
              <p>{text}</p>
              {note && <p className="note">{note}</p>}
            </div>
            {columns && rows && (
              <div className="table">
                <table aria-label={heading}>
                  <thead>
                    <tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
                  </thead>
                  <tbody>
                    {rows.map(([name, ...values], i) => (
                      <tr key={name} className={i === strong ? "strong" : undefined}>
                        <th scope="row">{name}</th>
                        {values.map((value, j) => <td key={columns[j + 1]}>{value}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {bars && (
              <ul className="bars">
                {bars.map(({ label, value }) => (
                  <li key={label}>
                    <span>{label}</span> <strong>{value.toFixed(1)}%</strong>
                    <i style={{ width: `${(value / Math.max(...bars.map((b) => b.value))) * 100}%` }} aria-hidden="true" />
                  </li>
                ))}
              </ul>
            )}
            {outcomes && (
              <dl className="outcomes">
                {outcomes.map(({ name, text }) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        ))}
        {project.next && <p className="line"><strong>Next step</strong> <span>{project.next}</span></p>}
        <p className="line"><strong>Built with</strong> <span>{project.stack.join(", ")}</span></p>
      </div>
    </div>
  );
}
