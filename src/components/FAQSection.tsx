import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How much does interior design cost in Nashik?",
    a: "Our projects start from ₹8 lakhs for a 1BHK and vary based on scope, materials, and design complexity. We offer a free consultation to provide an accurate estimate.",
  },
  {
    q: "How long does a complete interior project take?",
    a: "A typical residential project takes 45-90 days from design approval to handover. Timelines depend on the project scope and customization level.",
  },
  {
    q: "Do you provide 3D design visualizations?",
    a: "Yes! We provide detailed 3D renders and walkthroughs so you can see your space before construction begins.",
  },
  {
    q: "What areas in Nashik do you serve?",
    a: "We serve all areas of Nashik including Mhasrul, Gangapur Road, College Road, Indira Nagar, Panchavati, CIDCO, and surrounding regions.",
  },
  {
    q: "Do you handle modular kitchen installations?",
    a: "Absolutely! Modular kitchens are one of our specialties. We design and install customized modular kitchens with premium hardware and finishes.",
  },
  {
    q: "Can I see your previous work before booking?",
    a: "Yes, you can view our portfolio on this website or visit our studio near Old Petrol Pump, Mhasrul for a detailed walkthrough of our work.",
  },
];

const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="faq" className="section-padding bg-secondary/30">
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      <div className="max-w-3xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-body text-accent text-sm tracking-[0.3em] uppercase mb-4">FAQ</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
            Frequently Asked <span className="italic">Questions</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-card rounded-2xl overflow-hidden shadow-card"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-heading text-base md:text-lg font-semibold text-foreground pr-4">{faq.q}</span>
                <ChevronDown
                  size={20}
                  className={`text-accent flex-shrink-0 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              <motion.div
                initial={false}
                animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-6 font-body text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
