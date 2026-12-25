"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { basePath } from "@/lib/site";
import { Settings } from "./Settings";

export function Nav({ name }: { name: string }) {
  const path = usePathname();
  const [atProjects, setAtProjects] = useState(false);

  // The projects are part of the first page, so the menu follows the scroll there.
  // The area reaches far above the screen, so Projects stays marked down to the end of the page.
  useEffect(() => {
    const projects = document.getElementById("projects");
    if (!projects) return;
    const spy = new IntersectionObserver(([entry]) => setAtProjects(entry.isIntersecting), { rootMargin: "100000px 0px -59% 0px" });
    spy.observe(projects);
    return () => spy.disconnect();
  }, [path]);

  const home = path === "/";
  const about = path.startsWith("/about");

  // Next.js does not scroll when a link leads to the page that is already open, so the menu does it.
  const scrollOn = (samePage: boolean, href: string, id?: string) => (event: { preventDefault: () => void }) => {
    if (!samePage) return;
    event.preventDefault();
    const target = basePath + href;
    if (location.pathname + location.hash !== target) history.pushState(null, "", target);
    if (id) document.getElementById(id)?.scrollIntoView();
    else window.scrollTo({ top: 0 });
  };
  const toHome = scrollOn(home, "/");

  return (
    <header className="nav">
      <div className="wrap">
        <Link className="me" href="/" onNavigate={toHome}>{name}</Link>
        <nav aria-label="Main">
          <Link className="to-home" href="/" onNavigate={toHome} aria-current={home && !atProjects ? "page" : undefined}>Home</Link>
          <Link href="/#projects" onNavigate={scrollOn(home, "/#projects", "projects")} aria-current={path.startsWith("/projects") || (home && atProjects) ? "true" : undefined}>Projects</Link>
          <Link href="/about" onNavigate={scrollOn(about, path)} aria-current={about ? "page" : undefined}>About</Link>
        </nav>
        <Settings />
      </div>
    </header>
  );
}
