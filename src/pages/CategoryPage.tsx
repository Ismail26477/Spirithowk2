import { useParams, useNavigate } from "react-router-dom";
import { getProductsByCategory, categories } from "@/lib/products";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import ProductCard from "@/components/ProductCard";

const CategoryPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState("new");

  const category = categories.find(c => c.id === id);
  let products = getProductsByCategory(id || "");

  if (sortBy === "low") products = [...products].sort((a, b) => a.price - b.price);
  if (sortBy === "high") products = [...products].sort((a, b) => b.price - a.price);
  if (sortBy === "rating") products = [...products].sort((a, b) => b.rating - a.rating);

  return (
    <div className="pb-20">
      <div className="flex items-center gap-3 px-4 py-4 border-b border-border">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} className="text-foreground" /></button>
        <h1 className="font-heading text-xl text-foreground">{category?.name || "Category"}</h1>
      </div>

      {/* Sort */}
      <div className="flex gap-2 px-4 py-3 overflow-x-auto hide-scrollbar">
        {[
          { label: "Newest", value: "new" },
          { label: "Price: Low", value: "low" },
          { label: "Price: High", value: "high" },
          { label: "Top Rated", value: "rating" },
        ].map(opt => (
          <button
            key={opt.value}
            onClick={() => setSortBy(opt.value)}
            className={`px-3 py-1.5 text-[10px] font-body rounded-full whitespace-nowrap ${
              sortBy === opt.value ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="px-4 py-2">
        <p className="text-[10px] font-body text-muted-foreground mb-3">{products.length} products</p>
        <div className="grid grid-cols-2 gap-3 product-grid-staggered">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
