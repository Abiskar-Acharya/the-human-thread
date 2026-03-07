"use client";

import { useEffect, useState } from "react";
import type { Era } from "@/data/eras";

export function useCurrentEra(eras: Era[]) {
  const [currentEra, setCurrentEra] = useState<Era | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = Number(entry.target.id.replace("era-", ""));
            const era = eras.find((e) => e.id === id);
            if (era) setCurrentEra(era);
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    eras.forEach((era) => {
      const el = document.getElementById(`era-${era.id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [eras]);

  return currentEra;
}
