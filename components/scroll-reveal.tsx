"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Elemen yang sudah dianimasikan disimpan di memori, bukan di DOM
const revealed = new WeakSet<Element>();

const STEP_MS = 80;
const DURATION_MS = 700;
const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

function reveal(el: HTMLElement) {
  if (revealed.has(el)) return;
  revealed.add(el);

  const step = Math.min(Math.max(Number(el.dataset.revealDelay) || 0, 0), 5);
  const timing = {
    duration: DURATION_MS,
    delay: step * STEP_MS,
    easing: EASING,
  };

  // Opacity tetap 1 setelah selesai
  el.animate([{ opacity: 0 }, { opacity: 1 }], { ...timing, fill: "both" });

  // Gerakan naik dilepas setelah selesai agar tidak menimpa hover/transform yang sudah ada
  el.animate(
    [
      { transform: "translate3d(0, 24px, 0)" },
      { transform: "translate3d(0, 0, 0)" },
    ],
    { ...timing, fill: "backwards" }
  );
}

// Cadangan untuk browser lama: tampilkan semua elemen tanpa animasi
function showAll() {
  if (document.getElementById("scroll-reveal-fallback")) return;
  const style = document.createElement("style");
  style.id = "scroll-reveal-fallback";
  style.textContent = "[data-reveal]{opacity:1 !important}";
  document.head.appendChild(style);
}

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return; // CSS sudah tidak menyembunyikan elemen

    if (
      typeof IntersectionObserver === "undefined" ||
      typeof Element.prototype.animate !== "function"
    ) {
      showAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          reveal(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" }
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (!revealed.has(el)) observer.observe(el);
      });
    };

    scan();

    // Tangkap elemen yang baru dirender (pindah halaman, konten dinamis)
    let frame = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
