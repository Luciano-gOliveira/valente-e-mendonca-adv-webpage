'use client';

import { useEffect, useRef, useState } from 'react';

export function useRevealOnScroll<T extends HTMLElement>(
  threshold = 0.14,
  rootMargin = '0px 0px -40px 0px'
) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || isVisible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [isVisible, threshold, rootMargin]);

  return { ref, isVisible };
}