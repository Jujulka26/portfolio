"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import beagle from "@/assets/pet-beagle.webp";
import golden from "@/assets/pet-golden.webp";
import cat from "@/assets/pet-cat.webp";

const pets: { name: string; about: string; photo: StaticImageData }[] = [
  { name: "Golden", about: "Dog, 1 year", photo: golden },
  { name: "Beagle", about: "Dog, 3 years", photo: beagle },
  { name: "Grey Cat", about: "Cat, 2 years", photo: cat },
];
const TILT = [0, 5, -5];
const THROW = 110;

type Choice = "adopted" | "passed";

export function Swipe() {
  const [choices, setChoices] = useState<Choice[]>([]);
  const [drag, setDrag] = useState<number | null>(null);
  const start = useRef({ x: 0, last: 0, speed: 0 });
  const again = useRef<HTMLButtonElement>(null);
  const usedButtons = useRef(false);
  const finished = choices.length === pets.length;

  const choose = (choice: Choice) => {
    setDrag(null);
    setChoices((now) => (now.length < pets.length ? [...now, choice] : now));
  };
  const press = (choice: Choice) => {
    usedButtons.current = true;
    choose(choice);
  };
  const restart = () => {
    usedButtons.current = false;
    setChoices([]);
  };

  // The buttons switch off at the end, so hand keyboard focus to the next useful button.
  useEffect(() => {
    if (finished && usedButtons.current) again.current?.focus({ preventScroll: true });
  }, [finished]);

  const release = () => {
    if (drag === null) return;
    const end = drag + start.current.speed * 12;
    if (Math.abs(end) > THROW) {
      usedButtons.current = false;
      choose(end > 0 ? "adopted" : "passed");
    } else setDrag(null);
  };

  const lastPet = pets[choices.length - 1];
  const message = !lastPet
    ? "Swipe right to adopt, left to pass."
    : choices.at(-1) === "adopted"
      ? `${lastPet.name} is going home.`
      : `${lastPet.name} is still waiting.`;

  return (
    <div className="swipe">
      <p aria-live="polite">{message}</p>
      <div className="deck">
        <div className="pet end" inert={!finished}>
          <h4>That’s everyone</h4>
          <button ref={again} className="btn accent" onClick={restart}>Start over</button>
        </div>
        {pets.map((pet, i) => {
          const depth = i - choices.length;
          const choice = choices[i];
          const top = depth === 0;
          const x = top ? (drag ?? 0) : 0;
          return (
            <div
              key={pet.name}
              className={`pet ${choice ?? ""} ${top && drag !== null ? "dragging" : ""}`}
              inert={!top}
              style={{
                zIndex: pets.length - i,
                transform: choice
                  ? undefined
                  : top && drag !== null
                    ? `translateX(${x}px) rotate(${x * 0.05}deg)`
                    : `translateY(${depth * 8}px) rotate(${TILT[depth] ?? 0}deg) scale(${1 - depth * 0.03})`,
              }}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                start.current = { x: e.clientX, last: 0, speed: 0 };
                setDrag(0);
              }}
              onPointerMove={(e) => {
                if (drag === null) return;
                const now = e.clientX - start.current.x;
                start.current.speed = start.current.speed * 0.4 + (now - start.current.last) * 0.6;
                start.current.last = now;
                setDrag(now);
              }}
              onPointerUp={release}
              onPointerCancel={() => setDrag(null)}
            >
              <Image src={pet.photo} alt={pet.name} sizes="260px" draggable={false} />
              <div>
                <h4>{pet.name}</h4>
                <p>{pet.about}</p>
              </div>
              <span aria-hidden="true" className="stamp yes" style={{ opacity: choice === "adopted" ? 1 : Math.max(0, x / 90) }}>Adopt</span>
              <span aria-hidden="true" className="stamp no" style={{ opacity: choice === "passed" ? 1 : Math.max(0, -x / 90) }}>Pass</span>
            </div>
          );
        })}
      </div>
      <div className="actions">
        <button className="btn" disabled={finished} onClick={() => press("passed")}>Pass</button>
        <button className="btn accent" disabled={finished} onClick={() => press("adopted")}>Adopt</button>
      </div>
    </div>
  );
}
