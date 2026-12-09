"use client";

import Image from "next/image";
import type { CSSProperties } from "react";

const dishes = [
  ["Ghee Dosa", "Golden and crisp, served with sambar and coconut chutney."],
  ["Idly", "Soft steamed rice cakes, perfect with sambar and chutney."],
  ["Medhu Vada", "Golden lentil fritters with a crisp outside and tender centre."],
  ["Ghee Pongal", "Comforting rice and lentils with ghee and cashews."],
  ["Payasam", "A sweet finish, served in a small stainless-steel bowl."],
];

function delayFor(index: number): CSSProperties {
  return { "--delay": `${index === 0 ? 0 : index * 3 - 15}s` } as CSSProperties;
}

export function BuffetWheel() {
  return <section className="buffet-favourites" aria-labelledby="buffet-favourites-title">
    <div className="buffet-favourites-copy">
      <h2 id="buffet-favourites-title">Must-Try Buffet Favourites</h2>
      <div className="buffet-wheel-labels">
        {dishes.map(([name, description], index) => <div className="buffet-wheel-label" key={name} style={delayFor(index)}>
          <h3>{name}</h3><p>{description}</p>
        </div>)}
      </div>
    </div>
    <div className="buffet-wheel-window" aria-hidden="true">
      <div className="buffet-wheel-arc">
        <span className="buffet-wheel-marker" />
      </div>
      {dishes.map(([name], index) => <div className="buffet-wheel-orbit" key={name} style={delayFor(index)}>
        <div className="buffet-wheel-plate">
          <Image src={`/media/home/buffet-wheel-${index}.webp`} alt="" fill sizes="(max-width:760px) 77vw, 650px" />
        </div>
      </div>)}
    </div>
  </section>;
}
