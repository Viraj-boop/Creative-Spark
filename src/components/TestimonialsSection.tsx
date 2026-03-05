import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Homeowner, Nashik",
    text: "The Creative Spark transformed our 3BHK into a dream home. Their attention to detail and understanding of our taste was exceptional. Highly recommend for anyone in Nashik!",
    rating: 5,
  },
  {
    name: "Rajesh Patil",
    role: "Business Owner",
    text: "Our office space looks world-class now. The team delivered on time and within budget. The modular design is both functional and stunning.",
    rating: 5,
  },
  {
    name: "Anita Deshmukh",
    role: "Homeowner, Mhasrul",
    text: "From the first consultation to the final reveal, every step was smooth. Our kitchen is now the highlight of our home. Thank you, Creative Spark!",
    rating: 5,
  },
  {
    name: "Vikram Joshi",
    role: "Architect",
    text: "Collaborating with The Creative Spark was a pleasure. Their design sensibility and execution quality are top-notch. A truly professional team.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const next = () => setCurrent((p) => (p + 1) % testimonials.length);
  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="section-padding bg-background">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-body text-accent text-sm tracking-[0.3em] uppercase mb-4">Testimonials</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
            What Our <span className="italic">Clients</span> Say
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="relative"
        >
          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-card text-center relative">
            <Quote size={40} className="text-accent/20 mx-auto mb-6" />
            
            <motion.p
              key={current}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-body text-foreground text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto"
            >
              "{testimonials[current].text}"
            </motion.p>

            <div className="flex justify-center gap-1 mb-4">
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <Star key={i} size={16} className="text-bronze fill-bronze" />
              ))}
            </div>

            <p className="font-heading text-lg font-semibold text-foreground">{testimonials[current].name}</p>
            <p className="font-body text-muted-foreground text-sm">{testimonials[current].role}</p>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
