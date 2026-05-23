import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';

export default function AnimatedCounter({ value, suffix = '', label, duration = 2 }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: duration,
        ease: 'easeOut',
      });
      return controls.stop;
    }
  }, [isInView, value, count, duration]);

  // Sync motion value with local state for reliable rendering
  useEffect(() => {
    return rounded.on('change', (v) => setDisplayValue(v));
  }, [rounded]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 text-center">
      <motion.span className="font-serif text-4xl md:text-6xl font-light text-secondary mb-2 flex items-center justify-center">
        {displayValue}
        <span className="text-secondary/70 text-3xl md:text-4xl ml-0.5">{suffix}</span>
      </motion.span>
      <span className="font-sans text-xs md:text-sm tracking-widest text-primary/70 uppercase font-medium">
        {label}
      </span>
    </div>
  );
}
