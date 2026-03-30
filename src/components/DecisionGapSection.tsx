import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const gaps = [
  { current: "Fragmented data from multiple sources", ideal: "Unified intelligence framework" },
  { current: "Reactive decision-making", ideal: "Proactive strategic positioning" },
  { current: "Generic market reports", ideal: "Tailored investment insights" },
  { current: "Surface-level regulatory review", ideal: "Deep structural analysis" },
];

const DecisionGapSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-spacing" ref={ref}>
      <div className="section-container">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="label-text mb-6"
        >
          The Challenge
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="heading-lg mb-16"
        >
          The Decision‑Making Gap
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-0 border border-border">
          <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-border">
            <p className="label-text text-muted-foreground mb-8">What Is Happening</p>
            <ul className="space-y-6">
              {gaps.map((g, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                  className="body-md"
                >
                  {g.current}
                </motion.li>
              ))}
            </ul>
          </div>
          <div className="p-8 md:p-10 bg-primary text-primary-foreground">
            <p className="label-text text-primary-foreground/60 mb-8">What Should Be Done</p>
            <ul className="space-y-6">
              {gaps.map((g, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                  className="text-base font-sans font-light leading-relaxed text-primary-foreground/90"
                >
                  {g.ideal}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DecisionGapSection;
