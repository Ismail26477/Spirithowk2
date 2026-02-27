import { useStore } from "@/lib/store";
import { getProductById } from "@/lib/products";
import ProductCard from "./ProductCard";

const RecentlyViewed = () => {
  const { recentlyViewed } = useStore();
  const products = recentlyViewed.map(getProductById).filter(Boolean);

  if (products.length === 0) return null;

  return (
    <section className="px-4 py-6">
      <h2 className="font-heading text-xl text-foreground mb-4">Recently Viewed</h2>
      <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
        {products.map(p => p && (
          <div key={p.id} className="min-w-[140px] max-w-[140px]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentlyViewed;
