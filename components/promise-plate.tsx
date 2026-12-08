"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const photo = "/media/home/about-promise.webp";
const layers = ["chutney", "dal", "sambar", "curd", "pickle", "appalam", "poriyal", "rice"];

export function PromisePlate() {
  const plate = useRef<HTMLDivElement>(null);
  const [meal, setMeal] = useState("complete");

  useEffect(() => {
    const element = plate.current;
    if (!element || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setMeal("waiting");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setMeal("playing");
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={plate} className="promise-plate" data-meal={meal}>
    <div className="promise-meal-stage">
      <Image className="promise-meal-final" src={photo} alt="South Indian thali on a banana leaf with rice, appalam and vegetarian sides" fill sizes="(max-width:760px) 210px, 290px" />
      <div className="promise-meal-build" aria-hidden="true">
        <span className="promise-steel" />
        <span className="promise-banana-leaf" />
        {layers.map(layer => <span key={layer} className={`promise-food promise-food-${layer}`} />)}
      </div>
    </div>
  </div>;
}

