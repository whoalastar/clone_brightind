import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import strategyMeeting from "@/assets/strategy-meeting.jpg";

const ExecutiveSummary = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="executive-summary" className="section-spacing" ref={ref}>
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div>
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
              className="text-xl md:text-2xl lg:text-3xl font-serif font-400 leading-[1.4] text-foreground"
            >
              We provide <em className="text-primary not-italic font-600">investment intelligence</em> and{" "}
              <em className="text-primary not-italic font-600">strategic clarity</em> for organizations
              navigating Indonesia's complex market landscape.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="body-md mt-6"
            >
              We do not operate as a conventional research provider. We position ourselves as a strategic partner,
              delivering clarity in complex decision environments.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <img
              src={strategyMeeting}
              alt="Strategic consulting meeting"
              className="w-full h-[350px] md:h-[450px] object-cover"
              loading="lazy"
              width={1024}
              height={1024}
            />
            <div className="absolute inset-0 bg-primary/10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExecutiveSummary;
