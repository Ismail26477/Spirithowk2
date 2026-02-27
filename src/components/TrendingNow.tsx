import { getTrendingProducts } from "@/lib/products";
import ProductCard from "./ProductCard";
import { TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const TrendingNow = () => {
  const products = getTrendingProducts();

  return (
    <section className="px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp size={18} className="text-primary" />
          <h2 className="font-heading text-xl text-foreground">Trending Now</h2>
        </div>
        <Link to="/search" className="text-xs font-body text-primary tracking-wider">VIEW ALL</Link>
      </div>
      <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
        {products.map(p => (
          <div key={p.id} className="min-w-[150px] max-w-[150px]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrendingNow;
