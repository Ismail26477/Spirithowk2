import { useStore } from "@/lib/store";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";

const Cart = () => {
  const { cart, updateQty, removeFromCart, cartTotal } = useStore();
  const navigate = useNavigate();

  return (
    <div className="pb-24">
      <div className="flex items-center gap-3 px-4 py-4 border-b border-border">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} className="text-foreground" /></button>
        <h1 className="font-heading text-xl text-foreground">Shopping Bag ({cart.length})</h1>
      </div>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <p className="text-4xl mb-3">🛍️</p>
          <p className="font-heading text-xl text-foreground mb-2">Your bag is empty</p>
          <p className="text-xs font-body text-muted-foreground mb-4">Discover our latest collection</p>
          <Link to="/" className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg text-xs font-body tracking-wider uppercase">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="divide-y divide-border">
            {cart.map(item => (
              <div key={item.product.id} className="flex gap-3 p-4">
                <Link to={`/product/${item.product.id}`} className="w-20 h-24 rounded-lg overflow-hidden bg-secondary flex-shrink-0">
                  <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-body text-foreground line-clamp-1">{item.product.name}</p>
                  <p className="text-[10px] font-body text-muted-foreground mt-0.5">{item.size} · {item.color}</p>
                  <p className="text-sm font-body font-medium text-foreground mt-1">₹{item.product.price.toLocaleString()}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(item.product.id, item.quantity - 1)} className="w-6 h-6 rounded border border-border flex items-center justify-center">
                        <Minus size={12} className="text-foreground" />
                      </button>
                      <span className="text-xs font-body text-foreground">{item.quantity}</span>
                      <button onClick={() => updateQty(item.product.id, item.quantity + 1)} className="w-6 h-6 rounded border border-border flex items-center justify-center">
                        <Plus size={12} className="text-foreground" />
                      </button>
                    </div>
                    <button onClick={() => removeFromCart(item.product.id)}>
                      <Trash2 size={16} className="text-muted-foreground" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="mx-4 mt-4 bg-card border border-border rounded-xl p-4">
            <div className="flex justify-between text-sm font-body mb-2">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="text-foreground">₹{cartTotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm font-body mb-2">
              <span className="text-muted-foreground">Shipping</span>
              <span className="text-primary">Free</span>
            </div>
            <div className="border-t border-border pt-2 mt-2 flex justify-between text-sm font-body font-medium">
              <span className="text-foreground">Total</span>
              <span className="text-foreground">₹{cartTotal.toLocaleString()}</span>
            </div>
          </div>

          <div className="px-4 mt-4">
            <Link
              to="/checkout"
              className="w-full bg-primary text-primary-foreground py-3.5 rounded-lg flex items-center justify-center text-sm font-body tracking-wider uppercase"
            >
              Proceed to Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
