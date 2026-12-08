"use client";
import Image from "next/image";
import { useState } from "react";

const stops = [
  { label: "Canada", x: 18, y: 31, dish: "Masala Dosa", image: "dosa" },
  { label: "United Kingdom", x: 43, y: 33, dish: "Idli", image: "idli" },
  { label: "India", x: 66, y: 47, dish: "Vegetarian Thali", image: "thali" },
  { label: "Middle East", x: 56, y: 47, dish: "Ghee Pongal", image: "pongal" },
  { label: "Singapore", x: 74, y: 59, dish: "Medu Vada", image: "vada" },
  { label: "Australia", x: 82, y: 73, dish: "Filter Coffee", image: "coffee" },
];
export function FoodMap() {
  const [active, setActive] = useState<number | null>(null);
  const stop = active === null ? null : stops[active];
  return <section className="world-section" aria-label="Spreading flavours across borders">
    <div className="world-art" onPointerLeave={() => setActive(null)} onKeyDown={event => {if(event.key === "Escape") setActive(null);}}>
      <Image src="/media/home/world.webp" alt="Saravanaa Bhavan world map illustrated with South Indian dishes and international restaurant locations" width={703} height={487} sizes="100vw" />
      {stops.map((place,i) => <button key={place.label} className="map-stop" style={{left:place.x+"%",top:place.y+"%"}} aria-label={place.label + " · explore dish"} aria-expanded={active===i}
        onPointerEnter={event => {if(event.pointerType==="mouse") setActive(i);}} onFocus={()=>setActive(i)} onBlur={()=>setActive(null)} onClick={()=>setActive(i)} />)}
      {stop && <div className="map-pop" role="status" style={{left:Math.min(77,Math.max(23,stop.x))+"%",top:stop.y+"%"}}><Image src={"/media/home/"+stop.image+".webp"} alt="" width={48} height={48}/><span>Featured dish<strong>{stop.dish}</strong></span></div>}
    </div>
  </section>;
}
