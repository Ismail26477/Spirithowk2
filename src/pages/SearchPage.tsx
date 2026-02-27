import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { getProducts, categories } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

const sortOptions = [
  { label: "Newest", value: "new" },
  { label: "Price: Low", value: "low" },
  { label: "Price: High", value: "high" },
  { label: "Rating", value: "rating" },
];

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("new");
  const [showFilters, setShowFilters] = useState(false);

  let products = getProducts();

  if (query) {
    const q = query.toLowerCase();
    products = products.filter(p => p.name.toLowerCase().includes(q) || p.category.includes(q));
  }

  if (selectedCat) {
    products = products.filter(p => p.category === selectedCat);
  }

  if (sortBy === "low") products = [...products].sort((a, b) => a.price - b.price);
  if (sortBy === "high") products = [...products].sort((a, b) => b.price - a.price);
  if (sortBy === "rating") products = [...products].sort((a, b) => b.rating - a.rating);

  return (
    <div className="pb-20">
      {/* Search bar */}
      <div className="px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2 bg-secondary rounded-lg px-3 py-2.5">
          <Search size={16} className="text-muted-foreground" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search menswear..."
            className="flex-1 bg-transparent text-sm font-body text-foreground placeholder:text-muted-foreground outline-none"
            autoFocus
          />
          <button onClick={() => setShowFilters(!showFilters)}>
            <SlidersHorizontal size={16} className="text-muted-foreground" />
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Category sidebar */}
        <div className="w-20 flex-shrink-0 border-r border-border bg-card min-h-[calc(100vh-140px)]">
          <button
            onClick={() => setSelectedCat(null)}
            className={`w-full py-3 text-[10px] font-body text-center border-b border-border ${!selectedCat ? "text-primary bg-primary/10 border-l-2 border-l-primary" : "text-muted-foreground"}`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={`w-full py-3 text-[10px] font-body text-center border-b border-border ${selectedCat === cat.id ? "text-primary bg-primary/10 border-l-2 border-l-primary" : "text-muted-foreground"}`}
            >
              <span className="text-sm block mb-0.5">{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products */}
        <div className="flex-1 min-w-0">
          {/* Sort bar */}
          <div className="flex gap-2 px-3 py-2 overflow-x-auto hide-scrollbar border-b border-border">
            {sortOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => setSortBy(opt.value)}
                className={`px-3 py-1 text-[10px] font-body rounded-full whitespace-nowrap ${
                  sortBy === opt.value ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="p-3">
            <p className="text-[10px] font-body text-muted-foreground mb-3">{products.length} products</p>
            <div className="grid grid-cols-2 gap-2.5 product-grid-staggered">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
