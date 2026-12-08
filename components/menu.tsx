"use client";

import { useState } from "react";
import type { dishes } from "../content/site";

export function MenuCategories({ items }: { items: typeof dishes }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const categories = ["All", ...new Set(items.map(item => item.category))];
  const matching = items.filter(item => (category === "All" || category === item.category) &&
    (item.name + " " + item.description).toLowerCase().includes(query.trim().toLowerCase()));

  return <>
    <label className="search">Search dishes<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="e.g. dosa" /></label>
    <div className="actions filters" aria-label="Menu categories">
      {categories.map(item => <button type="button" key={item} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}
    </div>
    <p role="status" className="sr-only">{matching.length} dishes found</p>
    {matching.length ? <div className="card-grid">{matching.map(item => <article key={item.name} className="card">
      <p className="eyebrow">{item.category}</p><h3>{item.name}</h3><p>{item.description}</p>
    </article>)}</div> : <p>No dishes match your search.</p>}
  </>;
}
