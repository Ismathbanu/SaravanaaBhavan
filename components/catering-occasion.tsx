"use client";

import Image from "next/image";
import { useId, useState } from "react";

export function CateringOccasion({ title, description, image, index }: {
  title: string;
  description: string;
  image: string;
  index: number;
}) {
  const id = useId();
  const [expanded, setExpanded] = useState(false);

  return <li data-reveal style={{ animationDelay: (index * 70) + "ms" }}>
    <button type="button" className="celebration-portrait" aria-label={title}
      aria-expanded={expanded} aria-controls={id} aria-describedby={id}
      onClick={() => setExpanded(value => !value)}>
      <span className="celebration-photo">
        <Image src={image} alt="" fill sizes="(max-width:760px) 43vw, 192px" />
      </span>
      <span className="celebration-rim" aria-hidden="true" />
    </button>
    <h3>{title}</h3><p id={id}>{description}</p>
  </li>;
}
