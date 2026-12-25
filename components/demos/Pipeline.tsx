"use client";

import { useEffect, useRef, useState } from "react";
import { prefersLessMotion } from "@/lib/motion";

const steps = [
  { name: "Test and scan", tool: "JUnit, npm audit" },
  { name: "Build images", tool: "Docker" },
  { name: "End-to-end tests", tool: "Cypress" },
  { name: "Publish images", tool: "GitHub registry" },
  { name: "Deploy", tool: "Kubernetes" },
  { name: "Monitor", tool: "Grafana" },
];
const BREAKS_AT = 2;

type Run = { at: number; state: "ready" | "running" | "broken" | "live" };

const messages: Record<Run["state"], string> = {
  ready: "Ready when you are.",
  running: "On its way.",
  broken: "Stopped. The broken code never reached anyone.",
  live: "Live, and being monitored.",
};
const icons = {
  waiting: <circle cx="13" cy="13" r="10" />,
  running: <path d="M13 3a10 10 0 1 1-9 5.6" />,
  passed: <path d="M5 14l5.5 5.5L21 8" />,
  failed: <path d="M6 6l14 14M20 6L6 20" />,
  skipped: <circle cx="13" cy="13" r="10" />,
};

function stepState(i: number, { at, state }: Run): keyof typeof icons {
  if (state === "ready") return "waiting";
  if (i < at || state === "live") return "passed";
  if (i === at) return state === "broken" ? "failed" : "running";
  return state === "broken" ? "skipped" : "waiting";
}

export function Pipeline() {
  const [run, setRun] = useState<Run>({ at: 0, state: "ready" });
  const [breakTest, setBreakTest] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const push = () => {
    clearTimeout(timer.current);
    const pause = prefersLessMotion() ? 80 : 620;
    const go = (at: number) => {
      setRun({ at, state: "running" });
      timer.current = setTimeout(() => {
        if (breakTest && at === BREAKS_AT) setRun({ at, state: "broken" });
        else if (at === steps.length - 1) setRun({ at, state: "live" });
        else go(at + 1);
      }, pause);
    };
    go(0);
  };

  return (
    <div className="pipeline">
      <div className="actions">
        <button className="btn accent" onClick={push}>Push code</button>
        <label>
          <input type="checkbox" checked={breakTest} onChange={(e) => setBreakTest(e.target.checked)} />
          Break a test first
        </label>
      </div>
      <ol>
        {steps.map((step, i) => {
          const state = stepState(i, run);
          return (
            <li key={step.name} className={state}>
              <svg viewBox="0 0 26 26" aria-hidden="true">{icons[state]}</svg>
              <strong>{step.name}</strong>
              <small>{step.tool}</small>
              <span className="hidden-text">{state}</span>
            </li>
          );
        })}
      </ol>
      <p aria-live="polite">{messages[run.state]}</p>
    </div>
  );
}
