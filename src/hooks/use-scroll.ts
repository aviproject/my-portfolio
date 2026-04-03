"use client";

import { useEffect, useRef } from "react";
import { useInView, type UseInViewOptions } from "framer-motion";

export function useScrollSpy(sectionIds: string[], offset = 100) {
  const activeId = useRef<string>(sectionIds[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activeId.current = entry.target.id;
            // Dispatch custom event for navbar to listen
            window.dispatchEvent(
              new CustomEvent("sectionchange", {
                detail: { id: entry.target.id },
              })
            );
          }
        });
      },
      {
        rootMargin: `-${offset}px 0px -50% 0px`,
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds, offset]);

  return activeId;
}

export function useSectionInView(options?: UseInViewOptions) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
    ...options,
  });
  return { ref, isInView };
}
