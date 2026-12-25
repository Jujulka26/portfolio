import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Demo, sceneLamp, sceneSide } from "@/components/Demo";
import { LARGE } from "@/components/Projects";
import { Sections } from "@/components/Sections";
import { PageFade, PROJECT_MOTION, Shared } from "@/components/Shared";
import { Wall } from "@/components/Wall";
import { projects } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  return project ? pageMetadata(project.name, project.summary, `/projects/${id}`) : {};
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const i = projects.findIndex((p) => p.id === id);
  if (i < 0) notFound();
  const project = projects[i];
  const next = projects[(i + 1) % projects.length];
  const side = sceneSide(project, i);

  return (
    <PageFade><article>
      <section className={`scene opening ${side}`}>
        <Wall at={sceneLamp[side]} />
        <div className="wrap">
          <Link className="back" href={`/#${project.id}`} transitionTypes={PROJECT_MOTION}>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4M9 5l-5 5 5 5" /></svg>
            Back to projects
          </Link>
          <div className="words">
            <Shared id={project.id} part="name"><h1>{project.name}</h1></Shared>
            <Shared id={project.id} part="kind"><p className="kind">{project.kind}</p></Shared>
            <Shared id={project.id} part="summary"><p className="summary">{project.summary}</p></Shared>
            <div className="links">
              {project.live && <a className="text-link" href={project.live.url}>{project.live.label}</a>}
              {project.code && <a className="text-link" href={project.code}>View the code</a>}
            </div>
          </div>
          <Demo project={project} look={i < LARGE ? undefined : "cover"} />
        </div>
      </section>

      <Sections project={project} />

      {next !== project && (
        <nav className="next" aria-label="More projects">
          <div className="wrap">
            <Link className="text-link" href={`/#${project.id}`} transitionTypes={PROJECT_MOTION}>Back to projects</Link>
            <Link className="to" href={`/projects/${next.id}`}>
              <span>Next project</span>
              <strong>{next.name}</strong>
            </Link>
          </div>
        </nav>
      )}
    </article></PageFade>
  );
}
