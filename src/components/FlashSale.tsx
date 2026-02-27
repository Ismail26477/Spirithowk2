import { useState, useEffect } from "react";
import { getFlashSaleProducts } from "@/lib/products";
import ProductCard from "./ProductCard";
import { Flame } from "lucide-react";

const FlashSale = () => {
  const products = getFlashSaleProducts();
  const [time, setTime] = useState({ h: 5, m: 23, s: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Flame size={18} className="text-primary" />
          <h2 className="font-heading text-xl text-foreground">Flash Sale</h2>
        </div>
        <div className="flex items-center gap-1 font-body text-xs">
          {[pad(time.h), pad(time.m), pad(time.s)].map((v, i) => (
            <span key={i} className="flex items-center">
              <span className="bg-primary text-primary-foreground px-1.5 py-0.5 rounded text-[11px] font-medium">{v}</span>
              {i < 2 && <span className="text-muted-foreground mx-0.5">:</span>}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
        {products.map(p => (
          <div key={p.id} className="min-w-[140px] max-w-[140px]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FlashSale;
