import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Home, UtensilsCrossed, BedDouble, Bath, Building2, Palette } from "lucide-react";
import kitchenImg from "@/assets/kitchen-interior.jpg";
import bedroomImg from "@/assets/bedroom-interior.jpg";
import bathroomImg from "@/assets/bathroom-interior.jpg";

const services = [
  {
    icon: Home,
    title: "Living Room Design",
    description: "Elegant living spaces that combine comfort with contemporary style.",
    image: null,
  },
  {
    icon: UtensilsCrossed,
    title: "Modular Kitchen",
    description: "Smart, stylish modular kitchens designed for the modern Nashik home.",
    image: kitchenImg,
  },
  {
    icon: BedDouble,
    title: "Bedroom Interiors",
    description: "Serene bedroom designs that are your personal retreat.",
    image: bedroomImg,
  },
  {
    icon: Bath,
    title: "Bathroom Design",
    description: "Luxury bathroom interiors with premium fixtures and finishes.",
    image: bathroomImg,
  },
  {
    icon: Building2,
    title: "Commercial Spaces",
    description: "Professional office and retail interiors that elevate your brand.",
    image: null,
  },
  {
    icon: Palette,
    title: "Complete Home Decor",
    description: "End-to-end home styling including furniture, lighting & accessories.",
    image: null,
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding bg-secondary/30 relative">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-accent text-sm tracking-[0.3em] uppercase mb-4">Our Services</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
            What We <span className="italic">Create</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            From concept to completion, we bring your dream interiors to life with precision and passion.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative rounded-2xl overflow-hidden bg-card shadow-card hover-lift cursor-pointer"
            >
              {service.image && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="p-8">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                  <service.icon size={22} className="text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="font-body text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
