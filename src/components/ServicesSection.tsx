import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Intelligence",
    subtitle: "A. Intelligence",
    desc: "Consumer & Market Intelligence, Country & Industry Analysis — the foundational insight required to assess opportunities and market dynamics.",
  },
  {
    number: "02",
    title: "Strategy",
    subtitle: "B. Strategy",
    desc: "Market Entry Strategy, Business Strategy & Growth Advisory — alignment between market realities and strategic direction.",
  },
  {
    number: "03",
    title: "Investment Support",
    subtitle: "C. Investment Support",
    desc: "Investment Due Diligence, Forecasting & Scenario Analysis, Policy & Regulatory Analysis — reducing uncertainty and strengthening decision confidence.",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-spacing" ref={ref}>
      <div className="section-container">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="label-text mb-6"
        >
          Services
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="heading-lg mb-20"
        >
          What We Do
        </motion.h2>

        <div className="space-y-0">
          {services.map((s, i) => (
            <motion.div
              key={s.number}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.15 }}
              className="group border-t border-border py-10 md:py-14 flex flex-col md:flex-row md:items-center gap-6 md:gap-12 cursor-pointer
                         hover:pl-4 transition-all duration-500"
            >
              <span className="label-text text-muted-foreground/50 font-mono">{s.number}</span>
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif font-600 text-foreground group-hover:text-primary transition-colors duration-500">
                {s.title}
              </h3>
              <p className="body-md max-w-md md:ml-auto">{s.desc}</p>
              <ArrowRight
                size={20}
                className="text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300 hidden md:block"
              />
            </motion.div>
          ))}
          <div className="border-t border-border" />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
