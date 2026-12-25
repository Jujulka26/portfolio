"use client";

import { useRef, useState, type PointerEvent } from "react";

const shapes = {
  circle: { name: "Circle", outline: <circle cx="50" cy="50" r="46" /> },
  triangle: { name: "Triangle", outline: <path d="M50 7L95 88H5Z" /> },
  square: { name: "Square", outline: <rect x="4" y="4" width="92" height="92" rx="16" /> },
};
type Shape = keyof typeof shapes;
const outlines: Shape[] = ["circle", "triangle", "square"];
const pieces: Shape[] = ["square", "circle", "triangle"];
const TAP = 8;

function Picture({ shape }: { shape: Shape }) {
  return (
    <svg className={`toy ${shape}`} viewBox="0 0 100 100" aria-hidden="true">
      {shapes[shape].outline}
      <g className="face">
        <circle cx="39" cy="54" r="5" />
        <circle cx="61" cy="54" r="5" />
        <path d="M42 66q8 9 16 0" />
      </g>
    </svg>
  );
}

const Outline = ({ shape }: { shape: Shape }) => (
  <svg className="outline" viewBox="0 0 100 100" aria-hidden="true">{shapes[shape].outline}</svg>
);

/** The game as it looks before the first move. */
export function ShapesPicture() {
  return (
    <>
      {outlines.map((shape) => <span key={shape} className="shape"><Outline shape={shape} /></span>)}
      {pieces.map((shape) => <span key={shape} className="shape"><Picture shape={shape} /></span>)}
    </>
  );
}

/** Drag a shape to its outline, or tap the shape and then the outline. */
export function Shapes() {
  const [placed, setPlaced] = useState<Shape[]>([]);
  const [picked, setPicked] = useState<Shape | null>(null);
  const [drag, setDrag] = useState<{ shape: Shape; x: number; y: number } | null>(null);
  const [message, setMessage] = useState("Drag a shape, or tap it and then tap its outline.");
  const slots = useRef<Partial<Record<Shape, HTMLButtonElement | null>>>({});
  const from = useRef({ x: 0, y: 0, moved: 0 });
  const done = placed.length === pieces.length;

  const tryPlace = (shape: Shape, target: Shape) => {
    setPicked(null);
    if (shape !== target) return setMessage("Not that one. Try another outline.");
    setPlaced((now) => [...now, shape]);
    setMessage(placed.length === pieces.length - 1 ? "All matched. Well done." : `${shapes[shape].name} found its place.`);
  };
  const drop = (e: PointerEvent) => {
    if (!drag) return;
    setDrag(null);
    if (from.current.moved < TAP) return;
    const target = outlines.find((shape) => {
      const box = slots.current[shape]?.getBoundingClientRect();
      return box && e.clientX > box.left && e.clientX < box.right && e.clientY > box.top && e.clientY < box.bottom;
    });
    if (target && !placed.includes(target)) tryPlace(drag.shape, target);
  };
  const restart = () => {
    setPlaced([]);
    setPicked(null);
    setMessage("Drag a shape, or tap it and then tap its outline.");
    slots.current.circle?.focus({ preventScroll: true });
  };

  return (
    <div className="shapes">
      <div className="row">
        {outlines.map((shape) => {
          const full = placed.includes(shape);
          return (
            <button
              key={shape}
              ref={(el) => { slots.current[shape] = el; }}
              className={full ? "shape full" : "shape"}
              aria-label={full ? `${shapes[shape].name}, matched` : `${shapes[shape].name} outline`}
              onClick={() => { if (picked && !full) tryPlace(picked, shape); }}
            >
              {full ? <Picture shape={shape} /> : <Outline shape={shape} />}
            </button>
          );
        })}
      </div>
      <div className="row">
        {pieces.map((shape) =>
          placed.includes(shape) ? (
            <span key={shape} className="shape" />
          ) : (
            <button
              key={shape}
              className={`shape piece ${drag?.shape === shape ? "dragging" : ""}`}
              aria-label={shapes[shape].name}
              aria-pressed={picked === shape}
              style={drag?.shape === shape ? { transform: `translate(${drag.x}px, ${drag.y}px) scale(1.06)` } : undefined}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                from.current = { x: e.clientX, y: e.clientY, moved: 0 };
                setDrag({ shape, x: 0, y: 0 });
              }}
              onPointerMove={(e) => {
                if (!drag) return;
                const x = e.clientX - from.current.x;
                const y = e.clientY - from.current.y;
                from.current.moved = Math.max(from.current.moved, Math.hypot(x, y));
                setDrag({ shape, x, y });
              }}
              onPointerUp={drop}
              onPointerCancel={() => setDrag(null)}
              onClick={(e) => {
                // detail is 0 for a keyboard press, which never drags.
                if (e.detail !== 0 && from.current.moved >= TAP) return;
                setPicked(shape);
                setMessage(`${shapes[shape].name} picked. Now choose its outline.`);
              }}
            >
              <Picture shape={shape} />
            </button>
          ),
        )}
      </div>
      <div className="foot">
        <p aria-live="polite">{message}</p>
        {done && <button className="btn accent" onClick={restart}>Play again</button>}
      </div>
    </div>
  );
}
