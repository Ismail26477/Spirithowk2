import { Search, Menu, Heart, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import SideMenu from "./SideMenu";

const Header = () => {
  const { cartCount, wishlist } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        {/* Top promo bar */}
        <div className="gradient-gold py-1.5 px-3 text-center">
          <p className="text-xs font-body tracking-wider text-primary-foreground font-medium">
            FREE SHIPPING ON ORDERS ABOVE ₹2,999
          </p>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setMenuOpen(true)} className="text-foreground">
              <Menu size={22} />
            </button>
            <button onClick={() => navigate("/search")} className="text-foreground">
              <Search size={20} />
            </button>
          </div>

          <Link to="/" className="absolute left-1/2 -translate-x-1/2">
            <h1 className="font-heading text-2xl text-gold shimmer tracking-wide">
              Spirithowk
            </h1>
          </Link>

          <div className="flex items-center gap-3">
            <Link to="/wishlist" className="relative text-foreground">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-primary text-primary-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link to="/cart" className="relative text-foreground">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-primary text-primary-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* USP bar */}
        <div className="flex justify-around py-2 border-t border-border text-[10px] text-muted-foreground tracking-wider font-body uppercase">
          <span>✨ Premium Quality</span>
          <span>🚚 Free Delivery</span>
          <span>↩️ Easy Returns</span>
        </div>
      </header>

      <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};

export default Header;
