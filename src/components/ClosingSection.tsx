import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import abstractArchitecture from "@/assets/abstract-architecture.jpg";

const ClosingSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative overflow-hidden" ref={ref}>
      <div className="grid md:grid-cols-2 min-h-[400px]">
        <div className="relative">
          <img
            src={abstractArchitecture}
            alt="Modern architecture detail"
            className="w-full h-full object-cover min-h-[300px]"
            loading="lazy"
            width={800}
            height={1000}
          />
          <div className="absolute inset-0 bg-primary/20" />
        </div>

        <div className="bg-primary text-primary-foreground p-12 md:p-16 lg:p-20 flex items-center">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="text-xs md:text-sm font-sans font-medium uppercase tracking-[0.2em] text-primary-foreground/40 mb-6"
            >
              Closing Statement
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-xl md:text-2xl font-serif font-400 leading-[1.5] text-primary-foreground/90"
            >
              In an environment defined by complexity and uncertainty, the quality of decisions depends on the
              quality of insight.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base font-sans font-light leading-relaxed text-primary-foreground/60 mt-6"
            >
              Bright Indonesia Consulting provides the clarity required to navigate Indonesia's evolving market,
              enabling confident, informed, and strategic decisions.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClosingSection;
