import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  { num: "01", title: "Scope & Align", desc: "Define objectives, stakeholders, and success criteria." },
  { num: "02", title: "Research & Map", desc: "Primary and secondary research across market, industry, and regulatory dimensions." },
  { num: "03", title: "Analyze & Interpret", desc: "Synthesize findings into strategic intelligence with actionable recommendations." },
  { num: "04", title: "Deliver & Brief", desc: "Present findings through reports, decks, and executive briefings." },
  { num: "05", title: "Support & Iterate", desc: "Ongoing advisory support as conditions and requirements evolve." },
];

const MethodologySection = () => {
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
          Methodology
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="heading-lg mb-20"
        >
          How We Work
        </motion.h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] md:left-[23px] top-0 bottom-0 w-[1px] bg-border" />

          <div className="space-y-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                className="flex gap-6 md:gap-10 relative"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-primary bg-background flex items-center justify-center flex-shrink-0 z-10">
                  <span className="text-xs font-sans font-600 text-primary">{step.num}</span>
                </div>
                <div className="pt-1 md:pt-2">
                  <h3 className="heading-sm mb-2">{step.title}</h3>
                  <p className="body-md max-w-lg">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MethodologySection;
