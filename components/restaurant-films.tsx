"use client";
import { useEffect, useRef, useState } from "react";

const clips = ["culture", "ingredient", "food-preparation"];
export function RestaurantFilms() {
  const [index, setIndex] = useState(0);
  const player = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = player.current;
    if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.35 });
    observer.observe(video);
    return () => observer.disconnect();
  }, [index]);
  return <video ref={player} className="story-film" controls muted playsInline preload="metadata" poster="/media/dining.webp"
    aria-label={"Saravanaa Bhavan · " + clips[index]} src={"https://saravanabhavan.com/images/welcome_banner/" + clips[index] + ".mp4"}
    onEnded={() => setIndex((index + 1) % clips.length)} />;
}
