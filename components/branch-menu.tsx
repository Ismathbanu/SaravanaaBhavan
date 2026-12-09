"use client";

import { useState } from "react";
import type { Branch } from "../content/branches";

type Category = { name: string; note?: string; dishes: string[] };

const descriptions: Record<string, string> = {
  "paneer butter masala": "Soft paneer cubes in a rich, creamy tomato and butter gravy.",
  "kadaai paneer": "Paneer with bell peppers and onions in a mildly spiced kadaai gravy.",
  "mutter paneer": "Paneer and green peas simmered in a spiced tomato-onion gravy.",
  "palak paneer": "Soft paneer in a smooth, lightly spiced spinach gravy.",
  "baingan bharta": "Roasted eggplant cooked with onions, tomatoes and aromatic spices.",
  "aloo gobi masala": "Potatoes and cauliflower simmered in a spiced onion–tomato gravy.",
  "aloo gobi fry": "A dry-style preparation of potatoes and cauliflower with spices.",
  "aloo capsicum masala": "Potatoes and bell peppers in a mildly spiced tomato–onion gravy.",
};

function defaultCategory(categories: Category[]) {
  return categories.find(group => group.name.startsWith("Tandoori /"))?.name ?? categories[0].name;
}

export function BranchMenu({ branches, menus }: { branches: Branch[]; menus: Record<string, Category[]> }) {
  const [location, setLocation] = useState(branches[0].id);
  const [category, setCategory] = useState(defaultCategory(menus[branches[0].id]));
  const branch = branches.find(item => item.id === location) ?? branches[0];
  const categories = menus[branch.id];
  const active = categories.find(item => item.name === category) ?? categories[0];

  return <section className="branch-menu" id="branch-menu" aria-label="Menus by location">
    <div className="branch-menu-tabs" aria-label="Restaurant locations">
      {branches.map(item => <button key={item.id} type="button" aria-pressed={location === item.id} aria-controls="branch-dishes" onClick={() => {
        setLocation(item.id);
        setCategory(defaultCategory(menus[item.id]));
      }}>{item.id === "delta" ? "Delta, British Columbia" : item.name}</button>)}
    </div>
    <div className="branch-menu-layout">
      <div className="branch-menu-categories" aria-label={branch.name + " menu categories"}>
        {categories.map(item => <button key={item.name} type="button" aria-pressed={item.name === active.name} aria-controls="branch-dishes" onClick={() => setCategory(item.name)}>{item.name}</button>)}
      </div>
      <div className="branch-menu-panel" id="branch-dishes">
        <header aria-live="polite"><h2>{active.name}</h2>{active.note && <p>{active.note}</p>}</header>
        <ul className="branch-menu-dishes">
          {active.dishes.map(dish => <li key={dish}><h3>{dish}</h3>{descriptions[dish.toLowerCase()] && <p>{descriptions[dish.toLowerCase()]}</p>}</li>)}
        </ul>
        <a href={branch.menuUrl} className="branch-menu-source">View {branch.name}’s official menu</a>
      </div>
    </div>
  </section>;
}
