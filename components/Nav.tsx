"use client";

import { useEffect, useRef, useState } from "react";

export function Nav({ name, email, items }: { name: string; email: string; items: { id: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setHere(e.target.id)),
      { rootMargin: "-25% 0px -74% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((section) => spy.observe(section));
    return () => spy.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  return (
    <header
      ref={bar}
      className="nav"
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        toggle.current?.focus();
      }}
    >
      <div className="wrap">
        <a className="me" href="#home">{name}</a>
        <nav aria-label="Main">
          <button ref={toggle} className="toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
          <ul id="menu" className={open ? "open" : undefined}>
            {items.map(({ id, label }) => (
              <li key={id} className={id === "contact" ? "phone-only" : undefined}>
                <a href={`#${id}`} aria-current={here === id ? "true" : undefined} onClick={() => setOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn quiet" href={`mailto:${email}`}>Email me</a>
      </div>
    </header>
  );
}
