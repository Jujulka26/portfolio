"use client";

import { useState } from "react";
import { roomStatus } from "@/lib/monitor";

const blade = "M60 60C44 42 46 16 62 15C78 18 76 42 60 60Z";

export function Fan({ on = false }: { on?: boolean }) {
  return (
    <svg viewBox="0 0 120 160" aria-hidden="true">
    <path className="stand" d="M60 60V146M34 150H86" />
    <circle className="cage" cx="60" cy="60" r="55" />
    <g className={on ? "blades spin" : "blades"}>
      {[0, 120, 240].map((turn) => <path key={turn} d={blade} transform={`rotate(${turn} 60 60)`} />)}
    </g>
    <circle className="hub" cx="60" cy="60" r="8" />
  </svg>
  );
}

export function Monitor() {
  const [temperature, setTemperature] = useState(27);
  const [gas, setGas] = useState(60);
  const status = roomStatus(temperature, gas);
  const fan = status !== "Normal";

  return (
    <div className={`monitor ${status.toLowerCase()}`}>
      <Fan on={fan} />
      <div className="readout" role="status">
        <span>Status <b>{status}</b></span>
        <span>Fan <b>{fan ? "On" : "Off"}</b></span>
        <span>Buzzer <b>{status === "Critical" ? "On" : "Off"}</b></span>
      </div>
      <label>
        <span>Temperature <b>{temperature} °C</b></span>
        <input type="range" min={20} max={42} value={temperature} aria-valuetext={`${temperature} degrees Celsius`} onChange={(e) => setTemperature(Number(e.target.value))} />
      </label>
      <label>
        <span>Gas reading <b>{gas}</b></span>
        <input type="range" min={0} max={600} step={10} value={gas} onChange={(e) => setGas(Number(e.target.value))} />
      </label>
    </div>
  );
}
