import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      {/* Abstract geometric element */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[600px] md:h-[600px] opacity-[0.06]">
        <svg viewBox="0 0 400 400" className="w-full h-full">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <motion.line
              key={i}
              x1="200" y1="200"
              x2={200 + 180 * Math.cos((angle * Math.PI) / 180)}
              y2={200 + 180 * Math.sin((angle * Math.PI) / 180)}
              stroke="hsl(211, 52%, 25%)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.5 + i * 0.1, ease: "easeOut" }}
            />
          ))}
          {[60, 100, 140, 180].map((r, i) => (
            <motion.circle
              key={`c-${i}`}
              cx="200" cy="200" r={r}
              fill="none"
              stroke="hsl(211, 52%, 25%)"
              strokeWidth="0.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, delay: 1 + i * 0.2 }}
            />
          ))}
        </svg>
      </div>

      <div className="section-container relative z-10 pt-32 pb-20">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="label-text mb-8"
        >
          Bright Indonesia Consulting
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="heading-xl max-w-4xl"
        >
          Clarity for{" "}
          <span className="text-primary">High‑Stakes</span>{" "}
          Decisions
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="body-lg max-w-xl mt-8"
        >
          Investment-focused research and strategic advisory in Indonesia
        </motion.p>

        <motion.a
          href="#approach"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="inline-flex items-center gap-3 mt-12 px-8 py-4 border border-primary text-primary label-text
                     hover:bg-primary hover:text-primary-foreground transition-all duration-500 group"
        >
          Explore Our Expertise
          <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </motion.a>

        {/* Bottom line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-[1px] bg-border mt-24 origin-left"
        />
      </div>
    </section>
  );
};

export default HeroSection;
