import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useStore } from "@/lib/store";

const steps = ["Address", "Payment", "Confirm"];

const Checkout = () => {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();
  const { cartTotal, clearCart, cart } = useStore();

  const handleConfirm = () => {
    setStep(2);
    clearCart();
  };

  return (
    <div className="pb-24">
      <div className="flex items-center gap-3 px-4 py-4 border-b border-border">
        <button onClick={() => step > 0 ? setStep(s => s - 1) : navigate(-1)}>
          <ArrowLeft size={20} className="text-foreground" />
        </button>
        <h1 className="font-heading text-xl text-foreground">Checkout</h1>
      </div>

      {/* Steps */}
      <div className="flex items-center justify-center gap-2 py-4 px-4">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-body ${
              i <= step ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
            }`}>
              {i < step ? <Check size={14} /> : i + 1}
            </div>
            <span className={`text-xs font-body ${i <= step ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
            {i < steps.length - 1 && <div className={`w-8 h-px ${i < step ? "bg-primary" : "bg-border"}`} />}
          </div>
        ))}
      </div>

      <div className="px-4 py-4">
        {step === 0 && (
          <div className="space-y-3">
            <input placeholder="Full Name" className="w-full bg-secondary text-foreground placeholder:text-muted-foreground text-sm px-4 py-3 rounded-lg font-body outline-none" />
            <input placeholder="Phone Number" className="w-full bg-secondary text-foreground placeholder:text-muted-foreground text-sm px-4 py-3 rounded-lg font-body outline-none" />
            <input placeholder="Address Line 1" className="w-full bg-secondary text-foreground placeholder:text-muted-foreground text-sm px-4 py-3 rounded-lg font-body outline-none" />
            <input placeholder="City" className="w-full bg-secondary text-foreground placeholder:text-muted-foreground text-sm px-4 py-3 rounded-lg font-body outline-none" />
            <div className="flex gap-3">
              <input placeholder="State" className="flex-1 bg-secondary text-foreground placeholder:text-muted-foreground text-sm px-4 py-3 rounded-lg font-body outline-none" />
              <input placeholder="PIN Code" className="w-28 bg-secondary text-foreground placeholder:text-muted-foreground text-sm px-4 py-3 rounded-lg font-body outline-none" />
            </div>
            <button onClick={() => setStep(1)} className="w-full bg-primary text-primary-foreground py-3.5 rounded-lg text-sm font-body tracking-wider uppercase mt-4">
              Continue to Payment
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            {["Cash on Delivery", "UPI Payment", "Credit/Debit Card"].map((method, i) => (
              <button key={method} className={`w-full flex items-center gap-3 p-4 rounded-lg border text-left ${
                i === 0 ? "border-primary bg-primary/10" : "border-border"
              }`}>
                <div className={`w-4 h-4 rounded-full border-2 ${i === 0 ? "border-primary bg-primary" : "border-muted-foreground"}`}>
                  {i === 0 && <div className="w-full h-full rounded-full bg-primary-foreground scale-50" />}
                </div>
                <span className="text-sm font-body text-foreground">{method}</span>
              </button>
            ))}

            <div className="bg-card border border-border rounded-xl p-4 mt-4">
              <div className="flex justify-between text-sm font-body mb-2">
                <span className="text-muted-foreground">Order Total</span>
                <span className="text-foreground font-medium">₹{cartTotal.toLocaleString()}</span>
              </div>
            </div>

            <button onClick={handleConfirm} className="w-full bg-primary text-primary-foreground py-3.5 rounded-lg text-sm font-body tracking-wider uppercase">
              Place Order
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col items-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-4">
              <Check size={28} className="text-primary-foreground" />
            </div>
            <h2 className="font-heading text-2xl text-foreground mb-2">Order Confirmed!</h2>
            <p className="text-sm font-body text-muted-foreground mb-1">Order #SP{Math.floor(Math.random() * 900000 + 100000)}</p>
            <p className="text-xs font-body text-muted-foreground mb-6">You'll receive a confirmation on WhatsApp</p>
            <button onClick={() => navigate("/")} className="bg-primary text-primary-foreground px-8 py-3 rounded-lg text-sm font-body tracking-wider uppercase">
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
