import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FileText, Presentation, LineChart, BookOpen, BarChart, FileCheck } from "lucide-react";

const items = [
  { icon: FileText, label: "Market & Investment Reports" },
  { icon: FileCheck, label: "Due Diligence Reports" },
  { icon: Presentation, label: "Market Entry Strategy Decks" },
  { icon: BarChart, label: "Strategic Advisory Presentations" },
  { icon: LineChart, label: "Forecasting & Scenario Models" },
  { icon: BookOpen, label: "Policy & Regulatory Briefs" },
];

const DeliverablesSection = () => {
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
          Deliverables
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="heading-lg mb-6"
        >
          What You Receive
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="body-lg mb-16 max-w-2xl"
        >
          Our outputs are designed to be decision-ready and boardroom-level. Each deliverable is structured to
          provide clarity, reduce uncertainty, and support confident decision-making.
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              className="border border-border p-8 md:p-10 text-center group hover:border-primary/30 transition-colors duration-500"
            >
              <item.icon
                size={28}
                className="mx-auto mb-5 text-primary transition-transform duration-300 group-hover:-translate-y-1"
              />
              <p className="label-text text-xs">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeliverablesSection;
