import { Heart } from "lucide-react";
import { Product } from "@/lib/products";
import { useStore } from "@/lib/store";
import { Link } from "react-router-dom";
import { useState } from "react";

interface Props {
  product: Product;
  className?: string;
}

const ProductCard = ({ product, className = "" }: Props) => {
  const { toggleWishlist, isInWishlist } = useStore();
  const [loaded, setLoaded] = useState(false);
  const wishlisted = isInWishlist(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link
      to={`/product/${product.id}`}
      className={`group block relative ${className}`}
    >
      <div className="relative overflow-hidden rounded-lg bg-secondary aspect-[3/4]">
        {!loaded && <div className="absolute inset-0 img-skeleton" />}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${loaded ? "opacity-100" : "opacity-0"}`}
        />

        {product.badge && (
          <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-[10px] px-2 py-0.5 rounded font-body tracking-wider uppercase">
            {product.badge}
          </span>
        )}

        {discount > 0 && (
          <span className="absolute top-2 right-8 bg-destructive text-destructive-foreground text-[10px] px-1.5 py-0.5 rounded font-body">
            -{discount}%
          </span>
        )}

        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product.id); }}
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-background/60 backdrop-blur-sm flex items-center justify-center"
        >
          <Heart size={14} className={wishlisted ? "fill-primary text-primary" : "text-foreground"} />
        </button>
      </div>

      <div className="mt-2 px-0.5">
        <p className="text-xs font-body text-muted-foreground line-clamp-1">{product.name}</p>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-sm font-body font-medium text-foreground">₹{product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="text-xs text-muted-foreground line-through">₹{product.originalPrice.toLocaleString()}</span>
          )}
        </div>
        <div className="flex items-center gap-1 mt-0.5">
          <span className="text-[10px] text-gold">★</span>
          <span className="text-[10px] font-body text-muted-foreground">{product.rating} ({product.reviews})</span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
