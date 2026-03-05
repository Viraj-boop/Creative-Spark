import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import heroImg from "@/assets/hero-interior.jpg";
import kitchenImg from "@/assets/kitchen-interior.jpg";
import bedroomImg from "@/assets/bedroom-interior.jpg";
import bathroomImg from "@/assets/bathroom-interior.jpg";

const categories = ["All", "Living Room", "Kitchen", "Bedroom", "Bathroom"];

const projects = [
  { id: 1, title: "Modern Penthouse Living", category: "Living Room", image: heroImg },
  { id: 2, title: "Minimalist Modular Kitchen", category: "Kitchen", image: kitchenImg },
  { id: 3, title: "Serene Master Bedroom", category: "Bedroom", image: bedroomImg },
  { id: 4, title: "Spa-Inspired Bathroom", category: "Bathroom", image: bathroomImg },
  { id: 5, title: "Contemporary Family Room", category: "Living Room", image: heroImg },
  { id: 6, title: "Chef's Dream Kitchen", category: "Kitchen", image: kitchenImg },
];

const ProjectsSection = () => {
  const [filter, setFilter] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-body text-accent text-sm tracking-[0.3em] uppercase mb-4">Portfolio</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="italic">Signature</span> Projects
          </h2>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`font-body text-sm px-5 py-2 rounded-full transition-all duration-300 ${
                filter === cat
                  ? "bg-gradient-bronze text-accent-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer hover-lift"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <p className="text-bronze font-body text-xs tracking-widest uppercase">{project.category}</p>
                <h3 className="text-ivory font-heading text-xl font-semibold">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
