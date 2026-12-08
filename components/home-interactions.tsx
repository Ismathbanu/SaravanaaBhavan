"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { dishes } from "../content/site";

export function HomeMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.06 });
    document.querySelectorAll(".home [data-reveal], .about-page [data-reveal]").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return null;
}

const dishImages = ["dosa", "idli", "thali", "pongal", "vada", "coffee"];
const filters = [
  { label: "All dishes", categories: dishes.map(dish => dish.category) },
  { label: "Breakfast & tiffin", categories: ["Breakfast & Tiffin", "Snacks"] },
  { label: "Dosa & meals", categories: ["Dosa", "Traditional Meals"] },
  { label: "Coffee", categories: ["Coffee & Beverages"] },
];

export function SignatureDishes() {
  const [selected, setSelected] = useState(0);
  return <>
    <div className="home-filters" aria-label="Signature dish categories">
      {filters.map((filter, index) => <button key={filter.label} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>{filter.label}</button>)}
    </div>
    <ul className="dish-rail" tabIndex={0} aria-label="Signature dishes">
      {dishes.map((dish, index) => filters[selected].categories.includes(dish.category) && <li key={dish.name} className="home-dish" style={{ animationDelay: (index * 55) + "ms" }}>
        <div className="home-dish-photo"><Image src={"/media/home/" + dishImages[index] + ".webp"} alt="" fill sizes="(max-width: 760px) 180px, 220px" /></div>
        <p className="dish-category">{dish.category}</p><h3>{dish.name}</h3><p>{dish.description}</p>
      </li>)}
    </ul>
  </>;
}
