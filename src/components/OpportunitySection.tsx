import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, AlertTriangle, ChevronRight } from "lucide-react";
import indonesiaLandscape from "@/assets/indonesia-landscape.jpg";

const leftItems = [
  "A large and expanding consumer base",
  "Rapid digital transformation",
  "Increasing investment inflows",
  "Southeast Asia's largest economy",
];

const rightItems = [
  "Fragmented market conditions",
  "Evolving regulatory frameworks",
  "Sector-specific risks and uncertainties",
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
          className="heading-lg mb-8"
        >
          Indonesia: High Potential, High Complexity
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="body-lg mb-16 max-w-2xl"
        >
          Indonesia stands at the center of regional economic growth — a market where opportunity is significant,
          but clarity is limited.
        </motion.p>

        {/* Full-width image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-16 relative overflow-hidden"
        >
          <img
            src={indonesiaLandscape}
            alt="Indonesian landscape and infrastructure"
            className="w-full h-[250px] md:h-[350px] object-cover"
            loading="lazy"
            width={1024}
            height={1024}
          />
          <div className="absolute inset-0 bg-primary/10" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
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
            transition={{ duration: 0.8, delay: 0.6 }}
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
