import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  { num: "01", title: "Consultation", desc: "We understand your vision, needs, and budget in a free consultation." },
  { num: "02", title: "Concept & Design", desc: "Our designers create detailed 3D visualizations and mood boards." },
  { num: "03", title: "Approval & Planning", desc: "We refine designs based on your feedback and finalize materials." },
  { num: "04", title: "Execution", desc: "Our expert craftsmen bring the design to life with precision." },
  { num: "05", title: "Handover", desc: "Quality checks, final styling, and a beautiful reveal of your new space." },
];

const ProcessSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="section-padding bg-secondary/30">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-accent text-sm tracking-[0.3em] uppercase mb-4">Our Process</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
            How We <span className="italic">Work</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className={`relative flex items-start gap-6 mb-12 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"} hidden md:block`}>
                <div className="bg-card rounded-2xl p-6 shadow-card">
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="font-body text-muted-foreground text-sm">{step.desc}</p>
                </div>
              </div>

              {/* Circle */}
              <div className="relative z-10 w-16 h-16 rounded-full bg-gradient-bronze flex items-center justify-center flex-shrink-0 shadow-luxury">
                <span className="font-heading text-accent-foreground font-bold text-sm">{step.num}</span>
              </div>

              <div className="flex-1 md:hidden">
                <div className="bg-card rounded-2xl p-6 shadow-card">
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="font-body text-muted-foreground text-sm">{step.desc}</p>
                </div>
              </div>

              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
