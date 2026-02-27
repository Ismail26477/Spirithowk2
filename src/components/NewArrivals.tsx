import { useEffect, useRef } from "react";

const NewArrivals = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let pos = 0;
    const animate = () => {
      pos -= 0.5;
      if (pos <= -el.scrollWidth / 2) pos = 0;
      el.style.transform = `translateX(${pos}px)`;
      requestAnimationFrame(animate);
    };
    const id = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(id);
  }, []);

  const text = "✦ NEW ARRIVALS ✦ FRESH DROPS ✦ TRENDING NOW ✦ JUST IN ✦ ";

  return (
    <div className="overflow-hidden py-3 bg-secondary border-y border-border">
      <div ref={ref} className="flex whitespace-nowrap">
        <span className="text-xs font-body tracking-[0.3em] text-gold uppercase">{text}{text}</span>
      </div>
    </div>
  );
};

export default NewArrivals;
