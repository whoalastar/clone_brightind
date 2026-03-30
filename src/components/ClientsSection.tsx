import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, Landmark, Briefcase, TrendingUp, Users } from "lucide-react";

const clients = [
  { icon: Landmark, label: "Institutional Investors" },
  { icon: TrendingUp, label: "Venture Capital & Private Equity Firms" },
  { icon: Building2, label: "Corporations & Business Groups" },
  { icon: Briefcase, label: "Financial Institutions" },
  { icon: Users, label: "Strategic Decision Makers" },
];

const ClientsSection = () => {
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
          Our Clients
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="heading-lg mb-6"
        >
          Who We Work With
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="body-lg mb-16 max-w-2xl"
        >
          Our clients seek clarity in complex environments and require reliable, high-quality analysis
          to support critical decisions.
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {clients.map((client, i) => (
            <motion.div
              key={client.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              className="border border-border p-8 text-center group hover:border-primary/30 transition-colors duration-500"
            >
              <client.icon
                size={32}
                className="mx-auto mb-4 text-primary/60 group-hover:text-primary transition-colors duration-300"
              />
              <p className="text-xs font-sans font-medium text-muted-foreground leading-tight">{client.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
