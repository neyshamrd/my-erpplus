"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Elemen yang sudah ditangani disimpan di memori, bukan di DOM (aman untuk hydration)
const revealed = new WeakSet<Element>();

const STEP_MS = 60;
const MAX_STEP = 4;
const DURATION_MS = 520;
const DISTANCE_PX = 16;
const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

function show(el: HTMLElement, animated: boolean) {
  if (revealed.has(el)) return;
  revealed.add(el);

  // Tanpa animasi: langsung tampil (elemen terlewat saat scroll cepat, atau elemen bersarang)
  if (!animated) {
    el.animate([{ opacity: 1 }], { duration: 0, fill: "forwards" });
    return;
  }

  const step = Math.min(
    Math.max(Number(el.dataset.revealDelay) || 0, 0),
    MAX_STEP
  );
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
      { transform: `translate3d(0, ${DISTANCE_PX}px, 0)` },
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

    // rootMargin bawah POSITIF: animasi dimulai sedikit SEBELUM elemen masuk layar,
    // sehingga saat terlihat animasinya sudah berjalan (tidak ada jeda kosong)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          const rootTop = entry.rootBounds ? entry.rootBounds.top : 0;
          // Elemen yang sudah terlewat di atas layar (scroll cepat / lompat ke anchor)
          const passed = entry.boundingClientRect.bottom <= rootTop;

          if (!entry.isIntersecting && !passed) return; // masih di bawah, tunggu

          // Elemen di dalam elemen data-reveal lain: tampil langsung agar tidak fade ganda
          const nested = Boolean(el.parentElement?.closest("[data-reveal]"));

          show(el, entry.isIntersecting && !passed && !nested);
          observer.unobserve(el);
        });
      },
      { threshold: 0, rootMargin: "0px 0px 12% 0px" }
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
