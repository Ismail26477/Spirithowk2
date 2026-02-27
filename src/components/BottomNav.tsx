import { Home, Search, Heart, ShoppingBag, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useStore } from "@/lib/store";

const BottomNav = () => {
  const location = useLocation();
  const { cartCount } = useStore();
  const path = location.pathname;

  const items = [
    { icon: Home, label: "Home", to: "/" },
    { icon: Search, label: "Search", to: "/search" },
    { icon: Heart, label: "Wishlist", to: "/wishlist" },
    { icon: ShoppingBag, label: "Cart", to: "/cart", badge: cartCount },
    { icon: User, label: "Account", to: "/account" },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-50 bg-card/98 backdrop-blur-lg border-t border-border safe-bottom">
      <div className="flex justify-around items-center py-2.5 px-2">
        {items.map(item => {
          const active = path === item.to || (item.to !== "/" && path.startsWith(item.to));
          return (
            <Link key={item.to} to={item.to} className="flex flex-col items-center gap-1 relative min-w-[48px]">
              <div className="relative">
                <item.icon
                  size={22}
                  strokeWidth={active ? 2.5 : 1.5}
                  className={`transition-colors ${active ? "text-primary" : "text-muted-foreground"}`}
                />
                {item.badge && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-primary text-primary-foreground text-[9px] min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center font-body font-medium">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] font-body leading-none ${active ? "text-primary font-medium" : "text-muted-foreground"}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
