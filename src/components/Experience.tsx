import { motion } from "motion/react";

const Experience = () => {
  const experiences = [
    {
      role: "Independent Visual\u00A0Artist",
      org: "Jalpaiguri, West Bengal, India",
      period: "2015 – Present",
      desc: "Developed a distinctive style focused on realism and socio-political commentary. Recognized at international platforms including the International Art Expo (Best Artist 2024) and ICAG Golden Brush Award."
    },
    {
      role: "Senior Guitar Educator",
      org: "Western Music Theory — Private Studio",
      period: "15+ Years Experience",
      desc: "Mentoring students across acoustic, classical, and electric guitar styles. Building strong foundations in Western theory and performance technique."
    },
    {
      role: "Drawing & Visual\u00A0Arts Teacher",
      org: "Private Studio",
      period: "Ongoing",
      desc: "Guiding foundational and advanced drawing techniques, fostering creativity through structured learning and observational practice."
    },
    {
      role: "Exhibition Artist",
      org: "DAG & Academy of Fine Arts",
      period: "2023 – 2024",
      desc: "Presenting works exploring social narratives within contemporary settings at annual group exhibitions and curated shows."
    }
  ];

  return (
    <section id="experience" className="section-padding border-b border-brand-border bg-brand-primary relative">
      <div className="glow-orb w-[350px] h-[350px] bg-brand-accent/4 bottom-[10%] left-[5%]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-brand-accent mb-6 font-display font-bold">Background</h3>
          <h2 className="text-5xl md:text-7xl tagline text-white leading-tight">Professional Path</h2>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative pl-8 md:pl-12">
          {/* Main timeline line */}
          <div className="timeline-connector" />

          <div className="space-y-16">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.12, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                className="relative timeline-item group"
              >
                {/* Timeline dot */}
                <div className="timeline-dot" />

                <div className="pb-2">
                  <div className="text-brand-accent text-[10px] mb-3 font-display font-bold uppercase tracking-[0.2em]">
                    {exp.period}
                  </div>
                  <h4 className="text-xl md:text-2xl font-display font-bold mb-1 group-hover:text-brand-accent transition-colors duration-300">{exp.role}</h4>
                  <p className="text-brand-secondary text-[11px] uppercase tracking-widest mb-4 font-display">{exp.org}</p>
                  <p className="text-brand-secondary/70 text-sm leading-relaxed max-w-xl tagline">
                    {exp.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
