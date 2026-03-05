import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground section-padding pb-8">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div className="md:col-span-2">
          <h3 className="font-heading text-2xl font-bold mb-4">
            The Creative<span className="text-gradient-bronze"> Spark</span>
          </h3>
          <p className="font-body text-primary-foreground/60 text-sm leading-relaxed max-w-md mb-6">
            Nashik's premier interior design studio, transforming homes and commercial spaces with elegant, functional designs since 2012.
          </p>
          <div className="flex gap-4">
            {["Facebook", "Instagram", "Pinterest"].map((s) => (
              <a
                key={s}
                href="#"
                className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center font-body text-xs text-primary-foreground/60 hover:border-accent hover:text-accent transition-colors"
              >
                {s[0]}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
          <div className="space-y-2">
            {["About", "Services", "Projects", "Testimonials", "Contact"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="block font-body text-sm text-primary-foreground/60 hover:text-accent transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold mb-4">Contact</h4>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-bronze mt-0.5 flex-shrink-0" />
              <p className="font-body text-sm text-primary-foreground/60">Near Old Petrol Pump, Mhasrul, Dindori Rd, Nashik, Maharashtra</p>
            </div>
            <a href="tel:+919876543210" className="flex items-center gap-3 font-body text-sm text-primary-foreground/60 hover:text-accent transition-colors">
              <Phone size={16} className="text-bronze" /> +91 98765 43210
            </a>
            <a href="mailto:hello@thecreativespark.in" className="flex items-center gap-3 font-body text-sm text-primary-foreground/60 hover:text-accent transition-colors">
              <Mail size={16} className="text-bronze" /> hello@thecreativespark.in
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-body text-xs text-primary-foreground/40">
          © {new Date().getFullYear()} The Creative Spark. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="font-body text-xs text-primary-foreground/40 hover:text-accent transition-colors">Privacy Policy</a>
          <a href="#" className="font-body text-xs text-primary-foreground/40 hover:text-accent transition-colors">Terms of Service</a>
          <a href="#" className="font-body text-xs text-primary-foreground/40 hover:text-accent transition-colors">Cookie Policy</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
