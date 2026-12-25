import { ViewTransition, type ReactNode } from "react";

/** Put this on a link between Home and a project's page to play the motion. Every other link changes the page as usual. */
export const PROJECT_MOTION = ["project"];

const onlyForProjects = (name: string) => ({ project: name, default: "none" });

/** A part of a project that both pages show. It glides to its new place.
    `look` is "cover" when a small picture on Home grows into the demo. */
export function Shared({ id, part, look = part, children }: { id: string; part: "name" | "kind" | "summary" | "stage"; look?: string; children: ReactNode }) {
  return <ViewTransition name={`${id}-${part}`} share={onlyForProjects(`shared shared-${look}`)} default="none">{children}</ViewTransition>;
}

/** Everything else on the page. The old page fades away over the new one. */
export function PageFade({ children }: { children: ReactNode }) {
  return <ViewTransition enter={onlyForProjects("page-in")} exit={onlyForProjects("page-out")} default="none">{children}</ViewTransition>;
}
