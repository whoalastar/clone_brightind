import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-primary/80" />
        <div className="absolute inset-0 bg-foreground/30" />
      </div>

      <div className="section-container relative z-10 pt-32 pb-20">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xs md:text-sm font-sans font-medium uppercase tracking-[0.2em] text-primary-foreground/60 mb-8"
        >
          Bright Indonesia Consulting
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-700 leading-[1.1] tracking-tight text-primary-foreground max-w-4xl"
        >
          Clarity for{" "}
          <span className="text-secondary">High‑Stakes</span>{" "}
          Decisions
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-lg md:text-xl font-sans font-light leading-relaxed text-primary-foreground/70 max-w-xl mt-8"
        >
          Investment-focused research and strategic advisory in Indonesia
        </motion.p>

        <motion.a
          href="#approach"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="inline-flex items-center gap-3 mt-12 px-8 py-4 border border-primary-foreground/30 text-primary-foreground label-text
                     hover:bg-primary-foreground hover:text-primary transition-all duration-500 group"
        >
          Explore Our Expertise
          <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </motion.a>

        {/* Bottom line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-[1px] bg-primary-foreground/20 mt-24 origin-left"
        />
      </div>
    </section>
  );
};

export default HeroSection;
