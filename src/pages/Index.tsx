import HeroSlider from "@/components/HeroSlider";
import CategoryCircles from "@/components/CategoryCircles";
import FlashSale from "@/components/FlashSale";
import NewArrivals from "@/components/NewArrivals";
import TrendingNow from "@/components/TrendingNow";
import RecentlyViewed from "@/components/RecentlyViewed";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts, getProducts } from "@/lib/products";
import { Link } from "react-router-dom";

const Index = () => {
  const featured = getFeaturedProducts();
  const allProducts = getProducts().slice(0, 12);

  return (
    <div className="pb-20">
      <HeroSlider />
      <CategoryCircles />
      <NewArrivals />
      <TrendingNow />
      <FlashSale />

      {/* Featured Products - staggered grid */}
      <section className="px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-xl text-foreground">Featured</h2>
          <Link to="/search" className="text-xs font-body text-primary tracking-wider">VIEW ALL</Link>
        </div>
        <div className="grid grid-cols-2 gap-3 product-grid-staggered">
          {featured.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Membership */}
      <section className="mx-4 my-6 gradient-gold rounded-xl p-5 text-center">
        <h3 className="font-heading text-xl text-primary-foreground mb-1">Join the Club</h3>
        <p className="text-xs font-body text-primary-foreground/80 mb-3">Get exclusive deals & early access</p>
        <div className="flex gap-2">
          <input
            type="email"
            placeholder="Your email"
            className="flex-1 bg-background/20 backdrop-blur-sm text-primary-foreground placeholder:text-primary-foreground/50 text-xs px-3 py-2 rounded-lg font-body border-0 outline-none"
          />
          <button className="bg-background text-foreground px-4 py-2 rounded-lg text-xs font-body font-medium">
            Join
          </button>
        </div>
      </section>

      {/* You might also like */}
      <section className="px-4 py-6">
        <h2 className="font-heading text-xl text-foreground mb-4">You Might Also Like</h2>
        <div className="grid grid-cols-2 gap-3 product-grid-staggered">
          {allProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <RecentlyViewed />
    </div>
  );
};

export default Index;
