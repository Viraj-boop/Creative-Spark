import { motion } from "framer-motion";
import heroImage from "@/assets/hero-interior.jpg";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury interior design by The Creative Spark, Nashik"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-matte-black/80 via-matte-black/50 to-transparent" />
      </div>

      <div className="relative z-10 section-padding w-full max-w-7xl mx-auto pt-40">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl"
        >
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="text-bronze font-body text-sm tracking-[0.3em] uppercase mb-6"
          >
            Nashik's Premier Interior Design Studio
          </motion.p>

          <h1 className="font-heading text-4xl md:text-5xl lg:text-7xl font-bold text-ivory leading-[1.1] mb-6">
            Where Vision
            <br />
            Meets <span className="italic text-gradient-bronze">Elegance</span>
          </h1>

          <p className="font-body text-taupe/90 text-base md:text-lg leading-relaxed mb-10 max-w-lg">
            Transform your space into a masterpiece. Award-winning interior design &amp; décor solutions crafted for homes and businesses across Nashik.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-gradient-bronze text-accent-foreground px-8 py-4 rounded-full font-body font-semibold text-base hover:opacity-90 transition-opacity shadow-luxury"
            >
              Book Free Consultation
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center border border-ivory/30 text-ivory px-8 py-4 rounded-full font-body font-medium text-base hover:bg-ivory/10 transition-colors"
            >
              Explore Our Work
            </a>
          </div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex items-center gap-6 mt-12"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-taupe border-2 border-ivory/20 flex items-center justify-center text-xs font-body font-semibold text-charcoal">
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <div>
              <p className="text-ivory font-body text-sm font-semibold">500+ Happy Homeowners</p>
              <p className="text-taupe/70 font-body text-xs">⭐⭐⭐⭐⭐ 4.9/5 Rating</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
