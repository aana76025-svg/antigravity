import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState<'chair' | 'others'>('chair');

  const allItems = [
    {
      title: "The Regal Anchor",
      subtitle: "Artistic Chairs #01",
      desc: "An exploration of weighted existence and authority, juxtaposing a solid form with disciplined movement.",
      image: "/gallery/chair-01.jpg",
      category: "chair"
    },
    {
      title: "Equilibrium",
      subtitle: "Artistic Chairs #02",
      desc: "Tracing the curves of human resilience against the rigid structure of a silent observer.",
      image: "/gallery/chair-02.jpg",
      category: "chair"
    },
    {
      title: "Veneration",
      subtitle: "Artistic Chairs #03",
      desc: "A moment of stillness and introspection, finding spirit in the mundane and the architectural.",
      image: "/gallery/chair-03.jpg",
      category: "chair"
    },
    {
      title: "The Watchtower",
      subtitle: "Artistic Chairs #04",
      image: "/gallery/chair-04.jpg",
      desc: "Fragility meets height in a dreamlike elevation of perspective, where innocence overlooks the void.",
      category: "chair"
    },
    {
      title: "Core Strength",
      subtitle: "Artistic Chairs #05",
      image: "/gallery/chair-05.jpg",
      desc: "The tension of the human frame mirrored in the steadfast geometry of domestic support.",
      category: "chair"
    },
    {
      title: "The Guardian",
      subtitle: "Artistic Chairs #06",
      image: "/gallery/chair-06.jpg",
      desc: "Heightened curiosity and the watchful eye of the companion below.",
      category: "chair"
    },
    {
      title: "Pawn's Gamble",
      subtitle: "Artistic Chairs #07",
      image: "/gallery/chair-07.jpg",
      desc: "A surrealist encounter with scale and the unexpected weight of memory.",
      category: "chair"
    },
    {
      title: "Silent Ascent",
      subtitle: "Artistic Chairs #08",
      image: "/gallery/chair-08.jpg",
      desc: "An elevation of purpose where the human form and architectural lines merge into a singular expression of poise.",
      category: "chair"
    },
    {
      title: "Weightless Support",
      subtitle: "Other Works #01",
      image: "/gallery/other-01.jpg",
      desc: "An ethereal suspension where the domestic object defies gravity to cradle the human spirit.",
      category: "others"
    },
    {
      title: "Temporal Grace",
      subtitle: "Other Works #02",
      image: "/gallery/other-02.jpg",
      desc: "Capturing a moment of absolute balance amid the passage of time and tradition.",
      category: "others"
    }
  ];

  const filteredItems = allItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="section-padding bg-brand-primary relative">
      <div className="glow-orb w-[400px] h-[400px] bg-brand-accent/3 top-[20%] right-[5%]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-12">
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-brand-accent mb-6 font-display font-bold">Portfolio Gallery</h3>
            <h2 className="text-5xl md:text-7xl tagline text-white leading-tight">
              {activeCategory === 'chair' ? 'Artistic Chairs' : 'Other Works'}
            </h2>

            {/* Category Toggle */}
            <div className="flex gap-8 mt-12">
              <button
                onClick={() => setActiveCategory('chair')}
                className={`text-[11px] uppercase tracking-[0.3em] font-display transition-all duration-300 pb-2 border-b-2 ${activeCategory === 'chair' ? 'text-brand-accent border-brand-accent' : 'text-brand-secondary/40 border-transparent hover:text-brand-secondary'}`}
              >
                Artistic Chairs
              </button>
              <button
                onClick={() => setActiveCategory('others')}
                className={`text-[11px] uppercase tracking-[0.3em] font-display transition-all duration-300 pb-2 border-b-2 ${activeCategory === 'others' ? 'text-brand-accent border-brand-accent' : 'text-brand-secondary/40 border-transparent hover:text-brand-secondary'}`}
              >
                Other Works
              </button>
            </div>
          </motion.div>

          <motion.p
            className="max-w-md text-brand-secondary/60 text-sm tagline leading-relaxed md:text-right"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {activeCategory === 'chair'
              ? "A surrealist exploration of the human form in relationship with the geometry of domestic objects, questioning power, presence, and the weight of tradition."
              : "Diverse expressions exploring movement, stillness, and the interplay between architecture and emotion."
            }
          </motion.p>
        </div>

        <motion.div layout className="grid md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.image}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.23, 1, 0.32, 1] }}
                className="group relative bg-brand-surface border border-brand-border overflow-hidden"
              >
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-contain p-8 md:p-12 transition-transform duration-700 ease-out group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />

                  <div className="absolute top-6 left-6 z-10">
                    <span className="text-[9px] uppercase tracking-[0.3em] font-display font-medium opacity-40 bg-black/40 backdrop-blur-sm px-3 py-1">{item.subtitle}</span>
                  </div>

                  {/* Hover overlay */}
                  <div className="gallery-overlay opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <h4 className="text-2xl md:text-3xl tagline text-white mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.title}</h4>
                    <p className="text-sm text-brand-secondary leading-relaxed max-w-xs translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-100">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-20 flex flex-col items-center gap-6">
          <div className="h-px w-20 bg-brand-accent/30" />
          <p className="text-[10px] uppercase tracking-[0.4em] text-brand-accent/40 font-display">
            {activeCategory === 'chair' ? 'Artistic Chairs Collection' : 'Ongoing Series'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
