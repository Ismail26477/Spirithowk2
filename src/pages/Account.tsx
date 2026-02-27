import { ArrowLeft, ChevronRight, User, Package, Heart, MapPin, HelpCircle, LogOut } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";

const menuItems = [
  { icon: Package, label: "My Orders", to: "/" },
  { icon: Heart, label: "Wishlist", to: "/wishlist" },
  { icon: MapPin, label: "Saved Addresses", to: "/" },
  { icon: HelpCircle, label: "Help & Support", to: "/" },
];

const Account = () => {
  const navigate = useNavigate();

  return (
    <div className="pb-20">
      <div className="flex items-center gap-3 px-4 py-4 border-b border-border">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} className="text-foreground" /></button>
        <h1 className="font-heading text-xl text-foreground">My Account</h1>
      </div>

      {/* Profile card */}
      <div className="mx-4 mt-4 bg-card border border-border rounded-xl p-4 flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
          <User size={20} className="text-primary-foreground" />
        </div>
        <div>
          <p className="text-sm font-body font-medium text-foreground">Guest User</p>
          <p className="text-xs font-body text-muted-foreground">Sign in for a personalized experience</p>
        </div>
      </div>

      <div className="mt-4 mx-4 bg-card border border-border rounded-xl overflow-hidden divide-y divide-border">
        {menuItems.map(item => (
          <Link key={item.label} to={item.to} className="flex items-center justify-between p-4">
            <span className="flex items-center gap-3 text-sm font-body text-foreground">
              <item.icon size={18} className="text-muted-foreground" />
              {item.label}
            </span>
            <ChevronRight size={16} className="text-muted-foreground" />
          </Link>
        ))}
      </div>

      <button className="mx-4 mt-4 flex items-center gap-3 p-4 bg-card border border-border rounded-xl w-[calc(100%-2rem)] text-sm font-body text-destructive">
        <LogOut size={18} /> Sign Out
      </button>
    </div>
  );
};

export default Account;
