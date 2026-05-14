import { motion } from "motion/react";
import { Instagram, Linkedin, Palette } from "lucide-react";

const Footer = () => {
  const navItems = ["About", "Gallery", "Experience", "Contact"];

  return (
    <footer className="py-16 px-6 md:px-12 border-t border-brand-border bg-brand-primary">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8"
        >
          {/* Column 1: Brand Identity */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 bg-brand-accent flex items-center justify-center font-serif font-bold text-black text-lg">R</div>
              <div>
                <p className="font-display font-bold text-white text-sm tracking-[0.1em] uppercase">Rahul Adhikary</p>
                <p className="tagline text-brand-secondary text-xs tracking-wider">Visual{"\u00A0"}Artist & Musician</p>
              </div>
            </div>
            <p className="text-brand-secondary/50 text-xs leading-relaxed max-w-xs">
              Exploring the human condition through realism, figurative art, and 15+ years of musical mentorship. Based in Jalpaiguri, India.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-brand-accent mb-6 font-display font-bold">Navigation</h4>
            <div className="space-y-3">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-xs uppercase tracking-widest text-brand-secondary hover:text-brand-accent transition-colors duration-300 font-display"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Social Connect */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-brand-accent mb-6 font-display font-bold">Social Connect</h4>
            <div className="space-y-4">
              <a
                href="https://www.instagram.com/adhikary6275"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-secondary hover:text-brand-accent transition-all duration-300 flex items-center gap-3 group"
              >
                <Instagram size={16} className="group-hover:scale-110 transition-transform" />
                <span className="text-xs uppercase tracking-widest font-display">Instagram</span>
              </a>
              <a
                href="https://linkedin.com/in/rahuladhikary"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-secondary hover:text-brand-accent transition-all duration-300 flex items-center gap-3 group"
              >
                <Linkedin size={16} className="group-hover:scale-110 transition-transform" />
                <span className="text-xs uppercase tracking-widest font-display">LinkedIn</span>
              </a>
              <a
                href="https://www.artstation.com/rahuladhikary"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-secondary hover:text-brand-accent transition-all duration-300 flex items-center gap-3 group"
              >
                <Palette size={16} className="group-hover:scale-110 transition-transform" />
                <span className="text-xs uppercase tracking-widest font-display">ArtStation</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-brand-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[9px] uppercase tracking-widest text-[#555] font-display">
            © {new Date().getFullYear()} Rahul Adhikary. All Rights Reserved.
          </p>
          <p className="text-[9px] uppercase tracking-widest text-[#333] font-display">
            Visual{"\u00A0"}Artist & Musician — Jalpaiguri, India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
