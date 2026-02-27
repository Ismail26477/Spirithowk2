import { X, ChevronRight, User, Phone, Info, MapPin } from "lucide-react";
import { categories } from "@/lib/products";
import { Link } from "react-router-dom";

interface Props {
  open: boolean;
  onClose: () => void;
}

const SideMenu = ({ open, onClose }: Props) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute left-0 top-0 h-full w-[280px] bg-card border-r border-border animate-slideUp flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-heading text-xl text-gold">Spirithowk</h2>
          <button onClick={onClose}><X size={20} className="text-muted-foreground" /></button>
        </div>

        <nav className="flex-1 overflow-y-auto py-2">
          <div className="px-4 py-2">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-body mb-2">Shop by Category</p>
          </div>
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/category/${cat.id}`}
              onClick={onClose}
              className="flex items-center justify-between px-4 py-3 hover:bg-secondary transition-colors"
            >
              <span className="flex items-center gap-3 text-sm font-body text-foreground">
                <span className="text-lg">{cat.icon}</span>
                {cat.name}
              </span>
              <ChevronRight size={16} className="text-muted-foreground" />
            </Link>
          ))}

          <div className="border-t border-border mt-3 pt-3">
            <Link to="/account" onClick={onClose} className="flex items-center gap-3 px-4 py-3 text-sm font-body text-foreground">
              <User size={18} /> My Account
            </Link>
            <a href="tel:+919876543210" className="flex items-center gap-3 px-4 py-3 text-sm font-body text-foreground">
              <Phone size={18} /> Contact Us
            </a>
            <button className="flex items-center gap-3 px-4 py-3 text-sm font-body text-foreground">
              <MapPin size={18} /> Store Locator
            </button>
            <button className="flex items-center gap-3 px-4 py-3 text-sm font-body text-foreground">
              <Info size={18} /> About Us
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-border">
          <p className="text-[10px] text-muted-foreground font-body text-center">© 2026 Spirithowk Menswear</p>
        </div>
      </div>
    </div>
  );
};

export default SideMenu;
