import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const ExecutiveSummary = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="executive-summary" className="section-spacing" ref={ref}>
      <div className="section-container">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="label-text mb-6"
        >
          Executive Summary
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl md:text-3xl lg:text-4xl font-serif font-400 leading-[1.4] max-w-4xl text-foreground"
        >
          We provide <em className="text-primary not-italic font-600">investment intelligence</em> and{" "}
          <em className="text-primary not-italic font-600">strategic clarity</em> for organizations
          navigating Indonesia's complex market landscape. This is not conventional consulting —
          it is precision‑driven advisory for those who require certainty.
        </motion.p>
      </div>
    </section>
  );
};

export default ExecutiveSummary;
