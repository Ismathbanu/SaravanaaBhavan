"use client";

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
  const [query, setQuery] = useState("");
  const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");
  const matching = branches.filter(branch => normalize(branch.address + branch.province).includes(normalize(query)));
  return <>
    <label className="search">Search by city, area or postal code
      <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="e.g. Scarborough or V4C 6R4" />
    </label>
    <p className="sr-only" role="status">{matching.length} locations found</p>
    {matching.length === 0 && <p>No locations match your search.</p>}
    <div className="card-grid">{matching.map(branch => <article className="card" key={branch.id}>
      <p className="eyebrow">{branch.province}</p><h3>{branch.name}</h3>
      <p>{branch.address}</p>
      <ul className="hours">{branch.hours.map(hours => <li key={hours}>{hours}</li>)}</ul>
      <div className="actions">
        <a className="text-link" href={"tel:+1" + branch.phone}>{branch.phone}</a>
        <a className="text-link" href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(branch.address)}>Directions</a>
        <a className="text-link" href={branch.menuUrl}>Menu</a>
      </div>
    </article>)}</div>
  </>;
}
