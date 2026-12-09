"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollReveals() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const main = document.getElementById("main-content");
    if (!main) return;

    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add(target.hasAttribute("data-reveal") ? "revealed" : "heading-revealed");
        observer.unobserve(target);
      }
    }, { threshold: 0.06 });

    main.querySelectorAll("[data-reveal], section h2").forEach(element => {
      if (element.matches("h2") && element.closest("[data-reveal]")) return;
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
