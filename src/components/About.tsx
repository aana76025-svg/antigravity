import { motion } from "motion/react";

const About = () => {
  return (
    <section id="about" className="overflow-hidden border-b border-brand-border">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-square md:aspect-auto min-h-[500px] bg-brand-surface border-r border-brand-border overflow-hidden"
        >
          <img
            src="/about-photo.jpg"
            alt="Rahul Adhikary"
            className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-10 left-10 text-left pointer-events-none">
            <span className="text-[10px] uppercase tracking-[0.3em] text-brand-accent mb-2 block font-display">Identity</span>
            <h2 className="text-5xl tagline text-white">The Artist</h2>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="section-padding flex flex-col justify-center bg-brand-primary"
        >
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-brand-accent mb-8 font-display font-bold">Biography</h3>
          <div className="space-y-6 text-[#d8d8d8] leading-relaxed tagline text-lg lg:text-xl">
            <p>
              "My journey as an artist has been shaped by observation, introspection, and an unwavering
              curiosity about the human condition. Working primarily on flat surfaces, I create
              realistic and figurative compositions that reflect the complexities of daily life—capturing
              quiet tensions and social dynamics."
            </p>
          </div>
          <div className="mt-8 space-y-4 text-sm opacity-70 leading-relaxed font-sans uppercase tracking-[0.05em]">
            <p>
              Being self-taught has allowed me the freedom to develop a deeply personal visual language rooted in lived experiences and influenced by the socio-political environment around me.
            </p>
            <p>
              Parallel to my visual art practice, I have spent over 15 years mentoring students in Western music across acoustic, classical, and electric styles.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
