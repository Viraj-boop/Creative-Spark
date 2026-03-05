import { useState, useEffect } from "react";
import { Phone, MessageCircle } from "lucide-react";

const StickyCTA = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  const whatsappMsg = encodeURIComponent("Hi! I'm interested in interior design services.");

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href={`https://wa.me/919876543210?text=${whatsappMsg}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-green-600 text-accent-foreground flex items-center justify-center shadow-luxury hover:scale-110 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
      <a
        href="tel:+919876543210"
        className="w-14 h-14 rounded-full bg-gradient-bronze text-accent-foreground flex items-center justify-center shadow-luxury hover:scale-110 transition-transform"
        aria-label="Call us"
      >
        <Phone size={24} />
      </a>
    </div>
  );
};

export default StickyCTA;
