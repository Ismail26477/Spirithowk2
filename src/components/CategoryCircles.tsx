import { categories } from "@/lib/products";
import { Link } from "react-router-dom";

const CategoryCircles = () => {
  return (
    <section className="px-4 py-5">
      <h2 className="font-heading text-xl text-foreground mb-4">Shop by Category</h2>
      <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
        {categories.map(cat => (
          <Link
            key={cat.id}
            to={`/category/${cat.id}`}
            className="flex flex-col items-center gap-2 min-w-[70px]"
          >
            <div className="w-16 h-16 rounded-full border-2 border-gold overflow-hidden bg-secondary">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
            </div>
            <span className="text-[10px] font-body text-muted-foreground text-center leading-tight">
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryCircles;
