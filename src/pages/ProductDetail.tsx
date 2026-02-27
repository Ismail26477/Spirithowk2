import { useParams, useNavigate } from "react-router-dom";
import { getProductById, getProductsByCategory } from "@/lib/products";
import { useStore } from "@/lib/store";
import { useState, useEffect } from "react";
import { ArrowLeft, Heart, Minus, Plus, ShoppingBag, Star, Send } from "lucide-react";
import ProductCard from "@/components/ProductCard";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id || "");
  const { addToCart, toggleWishlist, isInWishlist, addRecentlyViewed } = useStore();

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [qty, setQty] = useState(1);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (id) addRecentlyViewed(id);
  }, [id]);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      setSelectedColor(product.colors[0]);
    }
  }, [product]);

  if (!product) return <div className="p-8 text-center text-muted-foreground font-body">Product not found</div>;

  const related = getProductsByCategory(product.category).filter(p => p.id !== product.id).slice(0, 4);
  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  const handleAdd = () => {
    addToCart(product, selectedSize, selectedColor, qty);
    navigate("/cart");
  };

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-background/95 backdrop-blur-md">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} className="text-foreground" /></button>
        <button onClick={() => toggleWishlist(product.id)}>
          <Heart size={20} className={isInWishlist(product.id) ? "fill-primary text-primary" : "text-foreground"} />
        </button>
      </div>

      {/* Image */}
      <div className="aspect-[3/4] bg-secondary">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>

      {/* Info */}
      <div className="px-4 pt-4 pb-6">
        {product.badge && (
          <span className="inline-block bg-primary text-primary-foreground text-[10px] px-2 py-0.5 rounded mb-2 font-body tracking-wider uppercase">
            {product.badge}
          </span>
        )}
        <h1 className="font-heading text-2xl text-foreground mb-1">{product.name}</h1>
        <div className="flex items-center gap-1 mb-3">
          <Star size={14} className="fill-primary text-primary" />
          <span className="text-sm font-body text-muted-foreground">{product.rating} ({product.reviews} reviews)</span>
        </div>

        <div className="flex items-baseline gap-2 mb-5">
          <span className="text-2xl font-body font-medium text-foreground">₹{product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <>
              <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice.toLocaleString()}</span>
              <span className="text-xs text-primary font-body">{discount}% OFF</span>
            </>
          )}
        </div>

        {/* Size */}
        <div className="mb-4">
          <p className="text-xs font-body text-muted-foreground mb-2 uppercase tracking-wider">Size</p>
          <div className="flex gap-2 flex-wrap">
            {product.sizes.map(s => (
              <button
                key={s}
                onClick={() => setSelectedSize(s)}
                className={`px-3 py-1.5 text-xs font-body rounded border transition-colors ${
                  selectedSize === s
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-foreground hover:border-primary"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Color */}
        <div className="mb-4">
          <p className="text-xs font-body text-muted-foreground mb-2 uppercase tracking-wider">Color</p>
          <div className="flex gap-2 flex-wrap">
            {product.colors.map(c => (
              <button
                key={c}
                onClick={() => setSelectedColor(c)}
                className={`px-3 py-1.5 text-xs font-body rounded border transition-colors ${
                  selectedColor === c
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-foreground hover:border-primary"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Qty */}
        <div className="mb-6">
          <p className="text-xs font-body text-muted-foreground mb-2 uppercase tracking-wider">Quantity</p>
          <div className="flex items-center gap-3">
            <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-8 h-8 rounded border border-border flex items-center justify-center text-foreground">
              <Minus size={14} />
            </button>
            <span className="text-sm font-body text-foreground w-8 text-center">{qty}</span>
            <button onClick={() => setQty(q => q + 1)} className="w-8 h-8 rounded border border-border flex items-center justify-center text-foreground">
              <Plus size={14} />
            </button>
          </div>
        </div>

        {/* Add to cart */}
        <button
          onClick={handleAdd}
          className="w-full bg-primary text-primary-foreground py-3.5 rounded-lg flex items-center justify-center gap-2 text-sm font-body tracking-wider uppercase"
        >
          <ShoppingBag size={16} /> Add to Cart
        </button>

        {/* Features */}
        <div className="grid grid-cols-3 gap-3 mt-6 text-center">
          {[
            { icon: "🚚", text: "Free Shipping" },
            { icon: "↩️", text: "Easy Returns" },
            { icon: "✅", text: "Authentic" },
          ].map((f, i) => (
            <div key={i} className="bg-secondary rounded-lg py-3">
              <div className="text-lg mb-1">{f.icon}</div>
              <span className="text-[10px] font-body text-muted-foreground">{f.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <section className="px-4 py-6 border-t border-border">
        <h3 className="font-heading text-xl text-foreground mb-4">Customer Reviews</h3>
        
        <div className="bg-secondary rounded-lg p-4 mb-4">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl font-body font-medium text-foreground">{product.rating}</span>
            <div>
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={12} className={s <= Math.round(product.rating) ? "fill-primary text-primary" : "text-muted-foreground"} />
                ))}
              </div>
              <p className="text-[10px] font-body text-muted-foreground mt-0.5">{product.reviews} reviews</p>
            </div>
          </div>
        </div>

        {/* Write review */}
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-xs font-body text-muted-foreground mb-2 uppercase tracking-wider">Write a Review</p>
          <div className="flex gap-1 mb-3">
            {[1,2,3,4,5].map(s => (
              <button key={s} onClick={() => setReviewRating(s)}>
                <Star size={18} className={s <= reviewRating ? "fill-primary text-primary" : "text-muted-foreground"} />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={reviewText}
              onChange={e => setReviewText(e.target.value)}
              placeholder="Share your experience..."
              className="flex-1 bg-secondary text-foreground placeholder:text-muted-foreground text-xs px-3 py-2 rounded-lg font-body border-0 outline-none"
            />
            <button className="bg-primary text-primary-foreground px-3 py-2 rounded-lg">
              <Send size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="px-4 py-6 border-t border-border">
          <h3 className="font-heading text-xl text-foreground mb-4">You May Also Like</h3>
          <div className="grid grid-cols-2 gap-3 product-grid-staggered">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
