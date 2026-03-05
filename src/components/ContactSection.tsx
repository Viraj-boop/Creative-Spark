import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      toast({ title: "Please fill required fields", variant: "destructive" });
      return;
    }
    setLoading(true);
    // Simulated submission
    await new Promise((r) => setTimeout(r, 1000));
    toast({ title: "Thank you!", description: "We'll contact you within 24 hours." });
    setForm({ name: "", email: "", phone: "", message: "" });
    setLoading(false);
  };

  const whatsappMsg = encodeURIComponent("Hi! I'm interested in interior design services from The Creative Spark, Nashik.");

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-accent text-sm tracking-[0.3em] uppercase mb-4">Get In Touch</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
            Let's Create <span className="italic">Together</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-6"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="font-body text-sm text-muted-foreground mb-2 block">Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-card border border-border rounded-xl px-4 py-3 font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent transition-colors"
                  placeholder="Your Name"
                  maxLength={100}
                />
              </div>
              <div>
                <label className="font-body text-sm text-muted-foreground mb-2 block">Phone *</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-card border border-border rounded-xl px-4 py-3 font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent transition-colors"
                  placeholder="+91 98765 43210"
                  maxLength={15}
                />
              </div>
            </div>
            <div>
              <label className="font-body text-sm text-muted-foreground mb-2 block">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-card border border-border rounded-xl px-4 py-3 font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent transition-colors"
                placeholder="your@email.com"
                maxLength={255}
              />
            </div>
            <div>
              <label className="font-body text-sm text-muted-foreground mb-2 block">Tell us about your project</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                className="w-full bg-card border border-border rounded-xl px-4 py-3 font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent transition-colors resize-none"
                placeholder="Describe your dream space..."
                maxLength={1000}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-bronze text-accent-foreground px-8 py-4 rounded-full font-body font-semibold text-base hover:opacity-90 transition-opacity shadow-luxury disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Send size={16} />
              {loading ? "Sending..." : "Book Free Consultation"}
            </button>
          </motion.form>

          {/* Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <a href="tel:+919876543210" className="flex items-center gap-4 p-4 rounded-xl bg-card shadow-card hover-lift">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Phone size={18} className="text-accent" />
                </div>
                <div>
                  <p className="font-body text-xs text-muted-foreground">Call Us</p>
                  <p className="font-body font-semibold text-foreground">+91 98765 43210</p>
                </div>
              </a>
              <a href="mailto:hello@thecreativespark.in" className="flex items-center gap-4 p-4 rounded-xl bg-card shadow-card hover-lift">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Mail size={18} className="text-accent" />
                </div>
                <div>
                  <p className="font-body text-xs text-muted-foreground">Email</p>
                  <p className="font-body font-semibold text-foreground">hello@thecreativespark.in</p>
                </div>
              </a>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-card shadow-card">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <MapPin size={18} className="text-accent" />
                </div>
                <div>
                  <p className="font-body text-xs text-muted-foreground">Visit Us</p>
                  <p className="font-body font-semibold text-foreground text-sm">Near Old Petrol Pump, Mhasrul, Dindori Rd, Nashik</p>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="rounded-2xl overflow-hidden shadow-card h-52">
              <iframe
                title="The Creative Spark Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3748.537!2d73.7919!3d20.0063!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDAwJzIyLjciTiA3M8KwNDcnMzEuMCJF!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/919876543210?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full border-2 border-green-600 text-green-700 px-6 py-3 rounded-full font-body font-semibold hover:bg-green-600 hover:text-accent-foreground transition-colors"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
