"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Settings } from "./Settings";

export function Nav({ name }: { name: string }) {
  const path = usePathname();
  const [atProjects, setAtProjects] = useState(false);

  // The projects are part of the first page, so the menu follows the scroll there.
  useEffect(() => {
    const projects = document.getElementById("projects");
    if (!projects) return;
    const spy = new IntersectionObserver(([entry]) => setAtProjects(entry.isIntersecting), { rootMargin: "-40% 0px -59% 0px" });
    spy.observe(projects);
    return () => spy.disconnect();
  }, [path]);

  const home = path === "/";
  return (
    <header className="nav">
      <div className="wrap">
        <Link className="me" href="/">{name}</Link>
        <nav aria-label="Main">
          <Link className="to-home" href="/" aria-current={home && !atProjects ? "page" : undefined}>Home</Link>
          <Link href="/#projects" aria-current={path.startsWith("/projects") || (home && atProjects) ? "true" : undefined}>Projects</Link>
          <Link href="/about" aria-current={path.startsWith("/about") ? "page" : undefined}>About</Link>
        </nav>
        <Settings />
      </div>
    </header>
  );
}
