import { useEffect, useRef } from 'react';

export function useScrollAnimation() {
   const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slide-up');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    const elements = section.querySelectorAll('.scroll-animate');

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return sectionRef;
}