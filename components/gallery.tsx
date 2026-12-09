"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export type Photo = { src: string; alt: string; category: string };

export function Gallery({ photos }: { photos: Photo[] }) {
  const [category, setCategory] = useState("All");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const available = new Set(photos.map(photo => photo.category));
  const preferredOrder = ["Food", "Restaurant", "Buffet", "Catering"];
  const categories = ["All", ...preferredOrder.filter(item => available.has(item)),
    ...[...available].filter(item => !preferredOrder.includes(item))];
  const filtered = photos.filter(photo => category === "All" || photo.category === category);
  const active = filtered[index];
  const step = (by: number) => setIndex(current => (current + by + filtered.length) % filtered.length);

  return <>
    <div className="actions filters" aria-label="Gallery categories">
      {categories.map(item => <button key={item} aria-pressed={category === item} onClick={() => { setIndex(0); setCategory(item); }}>{item}</button>)}
    </div>
    <div className="photo-grid" data-layout={category === "All" ? "mosaic" : "filtered"}>{filtered.map((photo, photoIndex) => <button key={photo.src} className="photo" onClick={() => { setIndex(photoIndex); dialog.current?.showModal(); }}>
      <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 100vw, 55vw" />
    </button>)}</div>
    <dialog ref={dialog} className="lightbox" aria-label="Gallery photo" onKeyDown={event => {
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    }}>
      <form method="dialog" className="dialog-close"><button aria-label="Close gallery photo">×</button></form>
      {active && <>
        <div className="large-photo"><Image src={active.src} alt={active.alt} fill sizes="85vw" /></div>
        <p aria-live="polite">{active.alt}</p>
        {filtered.length > 1 && <div className="actions"><button className="button" onClick={() => step(-1)}>Previous</button><button className="button" onClick={() => step(1)}>Next</button></div>}
      </>}
    </dialog>
  </>;
}
