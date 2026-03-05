import { useState, useEffect } from "react";
import { X } from "lucide-react";

const CookieConsent = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => setShow(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <div className="max-w-4xl mx-auto glass-card rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-luxury">
        <p className="font-body text-sm text-foreground">
          We use cookies to enhance your experience. By continuing, you agree to our{" "}
          <a href="#" className="text-accent underline">Cookie Policy</a>.
        </p>
        <div className="flex gap-3 flex-shrink-0">
          <button onClick={accept} className="bg-gradient-bronze text-accent-foreground px-6 py-2 rounded-full font-body text-sm font-semibold hover:opacity-90 transition-opacity">
            Accept
          </button>
          <button onClick={() => setShow(false)} className="p-2 text-muted-foreground hover:text-foreground transition-colors" aria-label="Close">
            <X size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
