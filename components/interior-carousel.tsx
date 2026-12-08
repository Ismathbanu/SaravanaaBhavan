"use client";
import Image from "next/image";
import { useState } from "react";

const rooms = [
  { name: "Scarborough", image: "scarborough" },
  { name: "Mississauga", image: "mississauga" },
  { name: "Delta, BC", image: "delta" },
];
export function InteriorCarousel() {
  const [active, setActive] = useState(0);
  const ordered = [-1, 0, 1].map(offset => (active + offset + rooms.length) % rooms.length);

  return <figure className="interior-carousel experience-gallery" aria-label="Saravanaa Bhavan restaurant locations">
    <div className="experience-photo-strip"><div className="experience-photo-track">
      {ordered.map(index => {
        const room = rooms[index];
        return <button type="button" key={room.image} className="experience-photo"
          aria-label={room.name} aria-pressed={active === index}
          onClick={() => setActive(index)}>
          <Image src={`/media/home/location-${room.image}.webp`} alt="" fill
            sizes={active === index ? "(max-width:760px) 70vw, 46vw" : "(max-width:760px) 18vw, 27vw"} />
          <span>{room.name}</span>
        </button>;
      })}
      {ordered.map(index => {
        const room = rooms[index];
        return <div key={"loop-" + room.image} className="experience-photo experience-photo-copy" data-wide={active === index} aria-hidden="true">
          <Image src={`/media/home/location-${room.image}.webp`} alt="" fill
            sizes={active === index ? "(max-width:760px) 70vw, 46vw" : "(max-width:760px) 18vw, 27vw"} />
          <span>{room.name}</span>
        </div>;
      })}
    </div></div>
  </figure>;
}
