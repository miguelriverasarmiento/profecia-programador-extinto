"use client";

import { useEffect, useRef, useState } from "react";

const items = [
  { id: "tesis", label: "La tesis" },
  { id: "registro", label: "Cronología" },
  { id: "dato", label: "El dato" },
  { id: "intereses", label: "Intereses" },
  { id: "cambios", label: "Cambios" },
  { id: "fuentes", label: "Fuentes" },
];

export default function SiteNav() {
  const [active, setActive] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!active || !nav || nav.scrollWidth <= nav.clientWidth) return;

    const link = nav.querySelector<HTMLElement>(`a[href="#${active}"]`);
    if (!link) return;

    const target =
      link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    nav.scrollTo({
      left: Math.max(0, target),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [active]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = 120;
      let current: string | null = null;

      for (const item of items) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= marker) {
          current = item.id;
        }
      }

      setActive(current);
    };

    const onScroll = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== 0) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav ref={navRef} className="navegacion" aria-label="Secciones">
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          aria-current={active === item.id ? "location" : undefined}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
