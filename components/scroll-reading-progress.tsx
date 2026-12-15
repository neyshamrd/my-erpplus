"use client";

import React, { useEffect, useState } from "react";

export default function ScrollReadingProgress() {
  const [progress, setProgress] = useState(0);
  const [headerHeight, setHeaderHeight] = useState(64);

  useEffect(() => {
    const headerEl =
      document.querySelector("header") ||
      (document.querySelector("nav")?.parentElement ?? null);

    const syncHeaderHeight = () => {
      if (headerEl) {
        const rect = headerEl.getBoundingClientRect();
        if (rect.height > 0) {
          setHeaderHeight(Math.round(rect.height));
        }
      }
    };

    const calculateProgress = () => {
      const docEl = document.documentElement;
      const body = document.body;

      const winScroll =
        window.scrollY || docEl.scrollTop || body.scrollTop || 0;

      const totalScrollable = Math.max(
        docEl.scrollHeight - docEl.clientHeight,
        body.scrollHeight - docEl.clientHeight,
        0
      );

      if (totalScrollable <= 0) {
        setProgress(0);
        return;
      }

      const pct = Math.min(
        100,
        Math.max(0, (winScroll / totalScrollable) * 100)
      );
      setProgress(pct);
    };

    syncHeaderHeight();
    calculateProgress();

    window.addEventListener("scroll", calculateProgress, { passive: true });
    window.addEventListener("resize", () => {
      syncHeaderHeight();
      calculateProgress();
    });

    const resizeObserver = new ResizeObserver(() => {
      syncHeaderHeight();
      calculateProgress();
    });

    resizeObserver.observe(document.documentElement);
    if (headerEl) {
      resizeObserver.observe(headerEl);
    }

    return () => {
      window.removeEventListener("scroll", calculateProgress);
      window.removeEventListener("resize", calculateProgress);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{ top: `${headerHeight}px` }}
      className="pointer-events-none fixed right-0 left-0 z-40 h-1 w-full bg-slate-200/50"
    >
      <div
        className="h-full bg-[#005FB1] transition-[width] duration-75 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}