"use client";

import Image from "next/image";
import { useState } from "react";
import type { Branch } from "../content/branches";

export function BranchOptions({ branches }: { branches: Branch[] }) {
  return branches.map(branch => <option key={branch.id} value={branch.id}>{branch.name} · {branch.province}</option>);
}

export function BranchSelector({ branches, mode }: { branches: Branch[]; mode: "order" | "menu" | "buffet" }) {
  const [selected, setSelected] = useState("");
  const branch = branches.find(item => item.id === selected);

  return <div className="branch-selector">
    <label>Choose a location
      <select value={selected} onChange={event => setSelected(event.target.value)}>
        <option value="">Select a branch</option>
        <BranchOptions branches={branches} />
      </select>
    </label>
    {branch && <div className="selection" aria-live="polite">
      <p>{branch.address}</p>
      {mode === "order" && <a className="button" href={branch.orderUrl}>Continue to Uber Eats</a>}
      {mode === "menu" && <a className="button" href={branch.menuUrl}>View {branch.name} menu</a>}
      {mode === "buffet" && <p>{branch.buffet?.hours ?? "Weekend buffet is not listed for this branch."}</p>}
      <a className="text-link" href={"tel:+1" + branch.phone}>{mode === "buffet" ? "Call to confirm · " : ""}{branch.phone}</a>
    </div>}
  </div>;
}

export function BranchFinder({ branches }: { branches: Branch[] }) {
  return <div className="contact-location-layout">
    <figure className="contact-location-photo">
      <Image src="/media/home/contact-storefront.webp" alt="Saravanaa Bhavan storefront with red signage and a glass façade" fill sizes="(max-width: 760px) 92vw, (max-width: 1200px) 50vw, 640px" />
    </figure>
    <div className="contact-location-list" role="region" aria-label="Canadian restaurants" tabIndex={0}>
      {branches.map(branch => <article className="contact-branch-card" key={branch.id}>
        <h3>{branch.name}{branch.id === "delta" ? ", BC" : ""}</h3>
        <address>{branch.address}</address>
        <ul className="hours">{branch.hours.map(hours => <li key={hours}>{hours}</li>)}</ul>
        <div className="contact-branch-actions">
          <a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(branch.address)}>Get Directions</a>
          <a href={"tel:+1" + branch.phone}>Call {branch.phone}</a>
          <a href={branch.menuUrl}>Menu</a>
        </div>
      </article>)}
    </div>
  </div>;
}
