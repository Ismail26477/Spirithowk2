import { useStore } from "@/lib/store";
import { getProductById } from "@/lib/products";
import { ArrowLeft } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import ProductCard from "@/components/ProductCard";

const Wishlist = () => {
  const { wishlist } = useStore();
  const navigate = useNavigate();
  const products = wishlist.map(getProductById).filter(Boolean);

  return (
    <div className="pb-20">
      <div className="flex items-center gap-3 px-4 py-4 border-b border-border">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} className="text-foreground" /></button>
        <h1 className="font-heading text-xl text-foreground">Wishlist ({products.length})</h1>
      </div>

      {products.length === 0 ? (
        <div className="flex flex-col items-center py-20 px-4 text-center">
          <p className="text-4xl mb-3">❤️</p>
          <p className="font-heading text-xl text-foreground mb-2">No saved items yet</p>
          <p className="text-xs font-body text-muted-foreground mb-4">Save items you love to your wishlist</p>
          <Link to="/" className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg text-xs font-body tracking-wider uppercase">
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="px-4 py-4 grid grid-cols-2 gap-3 product-grid-staggered">
          {products.map(p => p && <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
