import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { image: "/images/hero-banner-2.jpg", title: "Wedding Collection", subtitle: "Royal Sherwanis & More", cta: "Shop Now" },
  { image: "/images/products/lion-blazer.png", title: "Statement Blazers", subtitle: "Make an Entrance", cta: "Explore" },
  { image: "/images/products/camaca-blazer.png", title: "Heritage Suits", subtitle: "Timeless Elegance", cta: "Discover" },
  { image: "/images/products/maroon-kurta-set.jpg", title: "Festive Kurtas", subtitle: "Celebrate in Style", cta: "Shop" },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(p => (p + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full aspect-[4/5] overflow-hidden bg-secondary">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${i === current ? "opacity-100" : "opacity-0"}`}
        >
          <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
          <div className="absolute bottom-12 left-4 right-4">
            <p className="text-xs font-body tracking-[0.3em] uppercase text-gold mb-1">{slide.subtitle}</p>
            <h2 className="font-heading text-3xl text-foreground mb-3">{slide.title}</h2>
            <button className="bg-primary text-primary-foreground px-6 py-2.5 text-xs font-body tracking-widest uppercase rounded">
              {slide.cta}
            </button>
          </div>
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1 rounded-full transition-all duration-300 ${i === current ? "w-6 bg-primary" : "w-1.5 bg-foreground/30"}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
