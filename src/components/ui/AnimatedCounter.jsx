import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
export function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!visible || reduced) return;
    const animation = animate(0, value, {
      duration: 1.2,
      onUpdate: (current) => {
        if (ref.current)
          ref.current.textContent =
            Math.round(current).toLocaleString("en-IN") + suffix;
      },
    });
    return () => animation.stop();
  }, [visible, reduced, value, suffix]);
  return (
    <span ref={ref}>
      {value.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}
