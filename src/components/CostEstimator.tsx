import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const CostEstimator = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [area, setArea] = useState("");
  const [type, setType] = useState("1BHK");
  const [scope, setScope] = useState("basic");

  const rates: Record<string, Record<string, number>> = {
    basic: { "1BHK": 800, "2BHK": 750, "3BHK": 700, "4BHK+": 650, Villa: 900 },
    premium: { "1BHK": 1200, "2BHK": 1100, "3BHK": 1050, "4BHK+": 1000, Villa: 1400 },
    luxury: { "1BHK": 1800, "2BHK": 1700, "3BHK": 1600, "4BHK+": 1500, Villa: 2200 },
  };

  const estimate = area ? Math.round(parseInt(area) * (rates[scope]?.[type] || 800)) : 0;

  return (
    <section className="section-padding bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-body text-bronze text-sm tracking-[0.3em] uppercase mb-4">Cost Estimator</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">
            Get an <span className="italic">Instant</span> Estimate
          </h2>
          <p className="font-body text-primary-foreground/60 max-w-lg mx-auto">
            Use our quick calculator for a ballpark figure, then book a consultation for a detailed quote.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid md:grid-cols-3 gap-6 mb-8"
        >
          <div>
            <label className="font-body text-sm text-primary-foreground/60 mb-2 block">Area (sq. ft.)</label>
            <input
              type="number"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="e.g. 1000"
              className="w-full bg-primary-foreground/10 border border-primary-foreground/20 rounded-xl px-4 py-3 font-body text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-accent"
            />
          </div>
          <div>
            <label className="font-body text-sm text-primary-foreground/60 mb-2 block">Property Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-primary-foreground/10 border border-primary-foreground/20 rounded-xl px-4 py-3 font-body text-primary-foreground focus:outline-none focus:border-accent appearance-none"
            >
              {["1BHK", "2BHK", "3BHK", "4BHK+", "Villa"].map((t) => (
                <option key={t} value={t} className="bg-primary text-primary-foreground">{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="font-body text-sm text-primary-foreground/60 mb-2 block">Design Scope</label>
            <select
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className="w-full bg-primary-foreground/10 border border-primary-foreground/20 rounded-xl px-4 py-3 font-body text-primary-foreground focus:outline-none focus:border-accent appearance-none"
            >
              <option value="basic" className="bg-primary">Basic</option>
              <option value="premium" className="bg-primary">Premium</option>
              <option value="luxury" className="bg-primary">Luxury</option>
            </select>
          </div>
        </motion.div>

        {estimate > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-8 rounded-2xl border border-primary-foreground/10 mb-8"
          >
            <p className="font-body text-primary-foreground/60 text-sm mb-2">Estimated Cost</p>
            <p className="font-heading text-4xl md:text-5xl font-bold text-gradient-bronze">
              ₹{estimate.toLocaleString("en-IN")}
            </p>
            <p className="font-body text-primary-foreground/40 text-xs mt-2">*Approximate. Final quote after site visit.</p>
          </motion.div>
        )}

        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-gradient-bronze text-accent-foreground px-8 py-4 rounded-full font-body font-semibold hover:opacity-90 transition-opacity shadow-luxury"
          >
            Get Exact Quote – Book Free Visit
          </a>
        </div>
      </div>
    </section>
  );
};

export default CostEstimator;
