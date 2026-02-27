import { useState, useEffect } from "react";
import { X, Copy, Check } from "lucide-react";

const PromoPopup = () => {
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("promo-dismissed");
    if (!dismissed) {
      const timer = setTimeout(() => setShow(true), 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  const dismiss = () => {
    setShow(false);
    sessionStorage.setItem("promo-dismissed", "1");
  };

  const copyCode = () => {
    navigator.clipboard.writeText("SPIRIT25");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={dismiss} />
      <div className="relative bg-card border border-border rounded-xl p-6 w-full max-w-[320px] animate-fadeIn text-center">
        <button onClick={dismiss} className="absolute top-3 right-3 text-muted-foreground">
          <X size={18} />
        </button>

        <div className="text-3xl mb-2">🎉</div>
        <h3 className="font-heading text-2xl text-gold mb-1">Welcome!</h3>
        <p className="text-sm font-body text-muted-foreground mb-4">
          Get 25% off on your first order
        </p>

        <div className="flex items-center justify-center gap-2 bg-secondary rounded-lg px-4 py-2.5 mb-4">
          <span className="font-body text-sm tracking-widest text-foreground font-medium">SPIRIT25</span>
          <button onClick={copyCode} className="text-primary">
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </div>

        <button
          onClick={dismiss}
          className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg text-sm font-body tracking-wider uppercase"
        >
          Start Shopping
        </button>
      </div>
    </div>
  );
};

export default PromoPopup;
