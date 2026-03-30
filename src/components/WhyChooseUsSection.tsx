import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Layers, MapPin, Compass, Shield, Settings } from "lucide-react";

const reasons = [
  { icon: Target, title: "Investment Focus", desc: "Every engagement is anchored in investment relevance." },
  { icon: Layers, title: "Integrated Analysis", desc: "Market, industry, and regulatory dimensions unified." },
  { icon: MapPin, title: "Local Insight", desc: "On-the-ground expertise across Indonesia's regions." },
  { icon: Compass, title: "Decision-Oriented", desc: "Outputs designed to drive action, not just inform." },
  { icon: Shield, title: "Objectivity", desc: "Independent analysis free from conflicts of interest." },
  { icon: Settings, title: "Customization", desc: "Every project scoped to your specific requirements." },
];

const WhyChooseUsSection = () => {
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
          Why Us
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="heading-lg mb-16"
        >
          Why Choose Bright Indonesia
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className="p-8 bg-background border border-border hover:border-primary/30 transition-colors duration-500 group"
            >
              <r.icon size={22} className="text-primary mb-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              <h3 className="font-serif font-600 text-lg mb-2 text-foreground">{r.title}</h3>
              <p className="body-md text-sm">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
