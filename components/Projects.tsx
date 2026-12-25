"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Project } from "@/lib/content";
import { publicFile } from "@/lib/site";
import { Matching } from "./demos/Matching";
import { Monitor } from "./demos/Monitor";
import { Pipeline } from "./demos/Pipeline";
import { Shapes } from "./demos/Shapes";
import { Swipe } from "./demos/Swipe";
import { Website } from "./demos/Website";

function Demo({ project: { demo, name, live, image } }: { project: Project }) {
  switch (demo) {
    case "swipe": return <Swipe />;
    case "matching": return <Matching />;
    case "pipeline": return <Pipeline />;
    case "shapes": return <Shapes />;
    case "monitor": return <Monitor />;
    case "website": return live && image && <Website name={name} url={live.url} image={image} />;
    default: return image && <Image className="picture" src={publicFile(image.src)} alt={image.alt} width={1280} height={800} />;
  }
}

/** One project on stage at a time. The arrow keys, Home and End move between the tabs. */
export function Projects({ projects }: { projects: Project[] }) {
  const [current, setCurrent] = useState(0);
  const [view, setView] = useState<"purpose" | "stack">("purpose");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (i: number) => {
    const next = (i + projects.length) % projects.length;
    setCurrent(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="projects">
      <div className="wrap">
        <h2>Projects</h2>
        <div className="tabs" role="tablist" aria-label="Projects">
          {projects.map((project, i) => (
            <button
              key={project.id}
              ref={(el) => { tabs.current[i] = el; }}
              role="tab"
              id={`tab-${project.id}`}
              aria-controls={project.id}
              aria-selected={i === current}
              tabIndex={i === current ? 0 : -1}
              onClick={() => setCurrent(i)}
              onKeyDown={(e) => {
                const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: projects.length - 1 }[e.key];
                if (to === undefined) return;
                e.preventDefault();
                go(to);
              }}
            >
              {project.name}
            </button>
          ))}
        </div>
        {projects.map((project, i) => {
          const visual = Boolean(project.demo || project.image);
          return (
            <div
              key={project.id}
              id={project.id}
              className={visual ? "project" : "project words-only"}
              role="tabpanel"
              aria-labelledby={`tab-${project.id}`}
              hidden={i !== current}
            >
              <div className="words">
                <h3>{project.name}</h3>
                <p className="kind">{project.kind}</p>
                <p>{project.summary}</p>
                <div className="switch" role="group" aria-label="What to show">
                  <button aria-pressed={view === "purpose"} onClick={() => setView("purpose")}>Purpose</button>
                  <button aria-pressed={view === "stack"} onClick={() => setView("stack")}>Tech stack</button>
                </div>
                <div className="detail">
                  {view === "purpose" ? (
                    <>
                      <p>{project.purpose}</p>
                      <p className="tools">Built with {project.stack.map((s) => s.name).join(", ")}</p>
                    </>
                  ) : (
                    <dl>
                      {project.stack.map(({ name, use }) => (
                        <div key={name}>
                          <dt>{name}</dt>
                          <dd>{use}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
                <div className="links">
                  {project.live && <a className="text-link" href={project.live.url}>{project.live.label}</a>}
                  {project.code && (
                    <a className="text-link" href={project.code}>View the code<span className="hidden-text"> of {project.name}</span></a>
                  )}
                </div>
              </div>
              {visual && <div className="stage"><Demo project={project} /></div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
