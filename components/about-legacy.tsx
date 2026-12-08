"use client";
import Image from "next/image";
import { useState } from "react";

const milestones = [
  { label: "1981", title: "The Chennai beginning", description: "Saravanaa Bhavan opened its first restaurant in Chennai in 1981, with South Indian vegetarian cooking at the heart of the menu.", image: "home/thali.webp", alt: "South Indian vegetarian thali illustrating the restaurant’s culinary roots" },
  { label: "Beyond India", title: "Sharing familiar flavours abroad", description: "The restaurant grew beyond India, bringing familiar vegetarian dishes to South Indian communities and new diners around the world.", image: "home/location-delta.webp", alt: "Saravanaa Bhavan’s Delta location in Canada" },
  { label: "Canada today", title: "A place at the table", description: "Our Canadian restaurants welcome diners in Scarborough, Mississauga, Brampton and Delta.", image: "home/location-scarborough.webp", alt: "Saravanaa Bhavan’s Scarborough location" },
];

export function AboutLegacy() {
  const [active, setActive] = useState(0);
  const milestone = milestones[active];
  return <section className="about-legacy about-block" aria-labelledby="legacy-heading">
    <div className="container legacy-layout">
      <header className="legacy-heading">
        <p className="eyebrow">Our Legacy</p>
        <h2 id="legacy-heading">A Journey<br />Through Time.</h2>
        <div className="legacy-arrows" aria-label="Browse milestones">
          <button type="button" aria-label="Previous milestone" disabled={active === 0} onClick={() => setActive(active - 1)}>‹</button>
          <button type="button" aria-label="Next milestone" disabled={active === milestones.length - 1} onClick={() => setActive(active + 1)}>›</button>
        </div>
      </header>
      <div className="legacy-controls" aria-label="Legacy milestones">
        {milestones.map((item, index) => <button key={item.label} type="button" aria-pressed={active === index} aria-controls="legacy-story" onClick={() => setActive(index)}>{item.label}</button>)}
      </div>
      <div id="legacy-story" aria-live="polite">
        <div key={milestone.label} className="legacy-copy">
          <p className="legacy-year">{milestone.label}</p>
          <h3>{milestone.title}</h3>
          <p>{milestone.description}</p>
          <div className="legacy-visual"><Image src={"/media/" + milestone.image} alt={milestone.alt} fill sizes="(max-width:760px) 92vw, 36vw" /></div>
        </div>
      </div>
    </div>
  </section>;
}
