"use client";
import Image from "next/image";
import { useId, useState } from "react";
import { flavours } from "../content/global-flavours";
import { landPath } from "../content/world-land";

// Branch counts published in Saravanaa Bhavan’s global directory.
const branchCounts: Record<string, number> = {
  canada: 4, usa: 12, uk: 7, india: 31, uae: 18, malaysia: 4, singapore: 1, australia: 10,
};
const globalDirectory = "https://saravanabhavan.com/find-us";

export function GlobalFlavoursMap({ about = false }: { about?: boolean }) {
  const id = useId();
  const [selected, setSelected] = useState("canada");
  const [preview, setPreview] = useState<string>();
  const country = flavours.find(item => item.id === (preview ?? selected)) ?? flavours[0];

  function select(countryId: string) {
    setSelected(countryId);
    setPreview(undefined);
  }

  return <section id={about ? "global-presence" : undefined} className={about ? "global-flavours about-global" : "global-flavours"} aria-labelledby={id + "-title"}
    onKeyDown={event => { if (event.key === "Escape") setPreview(undefined); }}>
    <h2 id={id + "-title"}>{about ? "A Taste of Tradition Across the Globe." : "Flavours Across Borders"}</h2>
    <div className="flavours-layout">
      <div className="global-stage">
        <svg viewBox="0 0 1000 460" aria-label="World map with country controls">
          <defs><clipPath id={id + "-coast"}><path d={landPath}/></clipPath></defs>
          <foreignObject width="1000" height="460" clipPath={`url(#${id}-coast)`} aria-hidden="true">
            <Image src="/media/home/world-collage.webp" alt="" width={2000} height={920} sizes="(max-width: 950px) 96vw, 65vw" />
          </foreignObject>
          <path d={landPath} fill="none" stroke="#493624" strokeWidth="1" pointerEvents="none"/>
          {flavours.map(item => <g key={item.id} className={item.id === "canada" ? "country canada-marker" : "country"}
            role="button" tabIndex={0} aria-label={item.country} aria-pressed={selected === item.id}
            aria-controls={id + "-panel"} data-active={country.id === item.id}
            onPointerEnter={event => { if (event.pointerType === "mouse") setPreview(item.id); }}
            onPointerLeave={() => setPreview(undefined)}
            onFocus={() => setPreview(item.id)} onBlur={() => setPreview(undefined)}
            onClick={() => select(item.id)}
            onKeyDown={event => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                select(item.id);
              }
            }}>
            <path d={`M${item.marker.join(" ")}L${item.label.join(" ")}`} />
            <circle cx={item.marker[0]} cy={item.marker[1]} r="20" fill="transparent"/>
            <circle className="country-dot" cx={item.marker[0]} cy={item.marker[1]} r="6"/>
            <text x={item.label[0]} y={item.label[1]-6} textAnchor="middle">{item.country}</text>
          </g>)}
        </svg>
        <label className="global-select">Country
          <select value={country.id} onChange={event => select(event.target.value)}>
            {flavours.map(item => <option value={item.id} key={item.id}>{item.country}</option>)}
          </select>
        </label>
      </div>
      <article className="flavours-panel" id={id + "-panel"} aria-live="polite">
        <p className="eyebrow">{about ? "Global Presence" : "Featured South Indian Dishes"}</p>
        <h3>{country.country}</h3>
        {about ? <div>
          <p>{branchCounts[country.id]} {branchCounts[country.id] === 1 ? "branch" : "branches"} listed in the global directory.</p>
          {country.id === "canada" && <p>Scarborough, Mississauga, Brampton and Delta.</p>}
          <p><a className="text-link" href={country.cta ?? globalDirectory}>{country.cta ? "Find a Restaurant" : "View the global directory"}</a></p>
        </div> : <>
        <ul>
          {country.dishes.map(dish => <li key={dish.name}>
            <Image src={`/media/home/${dish.image}.webp`} alt={dish.alt} width={120} height={100} sizes="96px"/>
            <div><h4>{dish.name}</h4><p>{dish.description}</p></div>
          </li>)}
        </ul>
        {country.cta && <a className="text-link" href={country.cta}>Find a Restaurant</a>}
        </>}
      </article>
    </div>
    {about && <div className="container about-stats" aria-label="Saravanaa Bhavan at a glance">
      <div><strong>1981</strong>Established</div>
      <div><strong>24</strong>Countries reached</div>
      <div><strong>100+</strong>Branches worldwide</div>
      <div><strong>4</strong>Canadian locations</div>
    </div>}
  </section>;
}
