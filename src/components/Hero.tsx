import { motion } from "motion/react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden border-b border-brand-border bg-brand-surface">
      {/* Radial glow orbs */}
      <motion.div 
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="glow-orb w-[600px] h-[600px] bg-brand-accent/5 top-[10%] -right-[10%]" 
      />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="glow-orb w-[500px] h-[500px] bg-brand-accent/8 bottom-[5%] -left-[10%]" 
      />
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="glow-orb w-[300px] h-[300px] bg-brand-accent/4 top-[50%] left-[40%]" 
      />

      {/* Grid lines decorative */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-[0.03]"
        animate={{ 
          backgroundPosition: ["0px 0px", "80px 80px"] 
        }}
        transition={{ 
          repeat: Infinity, 
          duration: 4, 
          ease: "linear" 
        }}
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      <div className="max-w-6xl mx-auto section-padding text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Tagline — serif italic */}
          <motion.p
            className="tagline text-brand-accent text-lg md:text-xl mb-6 tracking-wide"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Observing the Human Condition Through Art
          </motion.p>

          {/* Main heading — bold uppercase sans */}
          <div className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-display font-black tracking-tight mb-8 uppercase leading-[0.9] text-white flex flex-wrap justify-center gap-x-4 md:gap-x-8">
            {["VISUAL", "ARTIST", "&", "MUSICIAN"].map((word, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 40, rotateX: 45 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.4 + (idx * 0.15), 
                  ease: [0.23, 1, 0.32, 1] 
                }}
                className={word === "&" ? "text-brand-accent/70" : ""}
                style={{ transformPerspective: 1000 }}
              >
                {word}
              </motion.span>
            ))}
          </div>

          <motion.p
            className="max-w-3xl mx-auto text-xs md:text-sm text-brand-secondary leading-relaxed mb-12 uppercase tracking-[0.2em] opacity-70 font-display"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Based in Jalpaiguri, India — At the intersection of realism,
            <br className="hidden md:block" /> social commentary, and 15 years of musical mentorship.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <a
              href="#gallery"
              className="px-10 py-4 bg-brand-accent text-black font-display font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 w-full sm:w-auto text-xs hover:shadow-[0_0_30px_rgba(212,175,55,0.2)]"
            >
              View Gallery
            </a>
            <a
              href="#contact"
              className="px-10 py-4 border border-brand-border hover:border-brand-accent text-white font-display font-bold uppercase tracking-widest transition-all duration-300 w-full sm:w-auto text-xs"
            >
              Get In Touch
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom decorative line */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-[9px] uppercase tracking-[0.3em] font-display text-brand-secondary">Scroll</span>
        <div className="w-px h-8 bg-brand-accent/40 animate-pulse" />
      </motion.div>
    </section>
  );
};

export default Hero;
