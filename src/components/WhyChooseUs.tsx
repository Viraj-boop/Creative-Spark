import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Clock, Award, HeartHandshake, Ruler, Sparkles } from "lucide-react";

const reasons = [
  { icon: Shield, title: "Trusted by 500+ Families", desc: "A decade of trust in Nashik's homes." },
  { icon: Clock, title: "On-Time Delivery", desc: "We respect deadlines as much as design." },
  { icon: Award, title: "Award-Winning Designs", desc: "Recognized for excellence in interior design." },
  { icon: HeartHandshake, title: "Personalized Approach", desc: "Every project is unique, just like you." },
  { icon: Ruler, title: "Precision Craftsmanship", desc: "Meticulous attention to every detail." },
  { icon: Sparkles, title: "Premium Materials", desc: "Only the finest materials and finishes." },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="max-w-7xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-bronze text-sm tracking-[0.3em] uppercase mb-4">Why Choose Us</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">
            The Creative Spark <span className="italic">Difference</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="flex gap-4 p-6 rounded-2xl border border-primary-foreground/10 hover:border-accent/30 transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex-shrink-0 flex items-center justify-center">
                <r.icon size={20} className="text-bronze" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold mb-1">{r.title}</h3>
                <p className="font-body text-primary-foreground/60 text-sm">{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
