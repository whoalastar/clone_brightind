import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { BarChart3, Factory, Scale, Lightbulb } from "lucide-react";
import dataAnalytics from "@/assets/data-analytics.jpg";

const items = [
  { icon: BarChart3, title: "Market Insight", desc: "Deep analysis of market dynamics, competitive landscapes, and emerging trends across sectors." },
  { icon: Factory, title: "Industry Analysis", desc: "Sector-specific intelligence covering value chains, key players, and structural shifts." },
  { icon: Scale, title: "Regulatory Evaluation", desc: "Comprehensive assessment of legal frameworks, licensing requirements, and policy risks." },
  { icon: Lightbulb, title: "Strategic Interpretation", desc: "Translating raw data into actionable strategies tailored to your investment thesis." },
];

const ApproachSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="approach" className="section-spacing bg-silver-light" ref={ref}>
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="label-text mb-6"
            >
              Our Approach
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="heading-lg mb-6"
            >
              Four Pillars of Strategic Clarity
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="body-lg"
            >
              Bright Indonesia Consulting bridges the decision-making gap by delivering investment-grade intelligence.
              Our work is designed not only to inform, but to enable decisions.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <img
              src={dataAnalytics}
              alt="Data analytics and market intelligence"
              className="w-full h-[280px] object-cover"
              loading="lazy"
              width={1200}
              height={800}
            />
            <div className="absolute inset-0 bg-primary/10" />
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.15 }}
              className="p-8 md:p-10 bg-background border border-border hover:border-primary/30 transition-colors duration-500 group"
            >
              <item.icon size={24} className="text-primary mb-6 transition-transform duration-300 group-hover:-translate-y-0.5" />
              <h3 className="heading-sm mb-4">{item.title}</h3>
              <p className="body-md">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
