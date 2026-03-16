import { useEffect, RefObject } from "react";

export function useScrollAnimation(
  ref: RefObject<HTMLElement>,
  animation: string,
  triggerAnimation = true
) {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];

      if (triggerAnimation && entry?.isIntersecting) {
        ref.current?.classList.add(animation);
      }
    });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  });
}
