"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/content";
import { publicFile } from "@/lib/site";
import { Fan } from "./demos/Monitor";
import { ShapesPicture } from "./demos/Shapes";
import { PROJECT_MOTION, Shared } from "./Shared";
import { LAMPS, Wall } from "./Wall";

type Card = Pick<Project, "id" | "name" | "kind" | "summary" | "demo" | "image">;

const COLUMNS = 3;

/** The same thing the project page opens with: its demo, or its picture. */
function Cover({ project: { image, demo } }: { project: Card }) {
  if (demo === "shapes") return <span className="cover drawn game"><ShapesPicture /></span>;
  if (demo === "monitor") return <span className="cover drawn"><Fan /></span>;
  if (image) return <span className="cover"><Image src={publicFile(image.src)} alt="" fill sizes="(max-width: 900px) 92vw, 400px" /></span>;
  return null;
}

/** The lamp moves to the project being pointed at. */
export function MoreProjects({ projects }: { projects: Card[] }) {
  const [lit, setLit] = useState(0);
  const columns = Math.min(COLUMNS, projects.length);
  const at = (((lit % columns) + 0.5) / columns) * LAMPS - 0.5;

  return (
    <section className="more-projects">
      <Wall at={at} moving />
      <ul className="wrap">
        {projects.map(({ id, name, kind, summary, demo, image }, i) => (
          <li key={id} id={id} className={i === lit ? "lit" : undefined} onPointerEnter={() => setLit(i)} onFocus={() => setLit(i)}>
            <Link href={`/projects/${id}`} transitionTypes={PROJECT_MOTION}>
              <Shared id={id} part="stage" look="cover"><Cover project={{ id, name, kind, summary, demo, image }} /></Shared>
              <Shared id={id} part="name"><h3>{name}</h3></Shared>
              <Shared id={id} part="kind"><span className="kind">{kind}</span></Shared>
              <span className="summary">{summary}</span>
              <span className="see">See the project</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
