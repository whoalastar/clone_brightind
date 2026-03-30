import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, AlertTriangle, ChevronRight } from "lucide-react";

const leftItems = [
  "Southeast Asia's largest economy",
  "270M+ population, growing middle class",
  "Abundant natural resources",
  "Accelerating digital transformation",
];

const rightItems = [
  "Multi-layered regulatory framework",
  "Diverse cultural & political landscape",
  "Infrastructure gaps across regions",
  "Opaque market data & local dynamics",
];

const OpportunitySection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-spacing bg-silver-light" ref={ref}>
      <div className="section-container">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="label-text mb-6"
        >
          The Landscape
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="heading-lg mb-16"
        >
          Indonesia: Opportunity vs Complexity
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <TrendingUp size={20} className="text-primary" />
              <span className="label-text text-primary">High Potential</span>
            </div>
            <ul className="space-y-5">
              {leftItems.map((item, i) => (
                <li key={i} className="flex items-start gap-3 body-md">
                  <ChevronRight size={16} className="text-primary mt-1 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <AlertTriangle size={20} className="text-muted-foreground" />
              <span className="label-text">High Complexity</span>
            </div>
            <ul className="space-y-5">
              {rightItems.map((item, i) => (
                <li key={i} className="flex items-start gap-3 body-md">
                  <ChevronRight size={16} className="text-muted-foreground mt-1 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OpportunitySection;
