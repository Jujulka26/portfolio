import Link from "next/link";
import type { Project } from "@/lib/content";
import { Demo, sceneLamp, sceneSide } from "./Demo";
import { MoreProjects } from "./MoreProjects";
import { PROJECT_MOTION, Shared } from "./Shared";
import { Wall } from "./Wall";

export const LARGE = 3;

/** The first three projects each get their own lit scene. The rest share one wall. */
export function Projects({ projects }: { projects: Project[] }) {
  const rest = projects.slice(LARGE);
  return (
    <div id="projects">
      <h2 className="hidden-text">Projects</h2>
      {projects.slice(0, LARGE).map((project, i) => {
        const side = sceneSide(project, i);
        return (
          <section key={project.id} id={project.id} className={`scene ${side}`}>
            <Wall at={sceneLamp[side]} />
            <div className="wrap">
              <div className="words">
                <Shared id={project.id} part="name"><h3>{project.name}</h3></Shared>
                <Shared id={project.id} part="kind"><p className="kind">{project.kind}</p></Shared>
                <Shared id={project.id} part="summary"><p className="summary">{project.summary}</p></Shared>
                <Link className="btn" href={`/projects/${project.id}`} transitionTypes={PROJECT_MOTION}>
                  See the project<span className="hidden-text">: {project.name}</span>
                </Link>
              </div>
              <Demo project={project} />
            </div>
          </section>
        );
      })}
      {rest.length > 0 && <MoreProjects projects={rest.map(({ id, name, kind, summary, demo, image }) => ({ id, name, kind, summary, demo, image }))} />}
    </div>
  );
}
