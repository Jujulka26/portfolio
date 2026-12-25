"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { publicFile } from "@/lib/site";

/** Shows a picture first and loads the website only when asked, so the page stays fast. */
export function Website({ url, image, name }: { url: string; image: { src: string; alt: string }; name: string }) {
  const [on, setOn] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (on) frame.current?.focus({ preventScroll: true });
  }, [on]);

  return (
    <div className="website">
      {on ? (
        <iframe ref={frame} src={url} title={`${name} prototype`} />
      ) : (
        <>
          <Image src={publicFile(image.src)} alt={image.alt} fill sizes="(max-width: 900px) 92vw, 680px" />
          <button className="btn accent" onClick={() => setOn(true)}>Try the prototype</button>
        </>
      )}
    </div>
  );
}
