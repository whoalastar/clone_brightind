import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, MapPin, Phone, Mail } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="section-spacing" ref={ref}>
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="label-text mb-6"
            >
              Contact
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="heading-lg mb-8"
            >
              Let's Discuss Your Objectives
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="body-lg mb-10"
            >
              Whether you're exploring Indonesia for the first time or deepening an existing position,
              we're here to provide the clarity you need.
            </motion.p>

            {/* Office info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-5 border-t border-border pt-8"
            >
              <div className="flex items-start gap-4">
                <MapPin size={18} className="text-primary mt-1 flex-shrink-0" />
                <p className="body-md text-sm">
                  Menara Thamrin, Suite 505, 5th Floor<br />
                  Jl. M.H. Thamrin Kav. 3<br />
                  Menteng, Central Jakarta 10250, Indonesia
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Phone size={18} className="text-primary flex-shrink-0" />
                <p className="body-md text-sm">+62 21 2302800 / +62 21 3150795</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail size={18} className="text-primary flex-shrink-0" />
                <p className="body-md text-sm">suanning@bright-consulting.co.id</p>
              </div>
            </motion.div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
          >
            {submitted ? (
              <div className="py-16 text-center">
                <p className="heading-sm text-primary mb-2">Thank you.</p>
                <p className="body-md">We'll be in touch shortly.</p>
              </div>
            ) : (
              <>
                <div>
                  <label className="label-text block mb-2">Name</label>
                  <input
                    type="text"
                    required
                    className="w-full border-b border-border bg-transparent py-3 font-sans text-foreground placeholder:text-muted-foreground/40
                               focus:outline-none focus:border-primary transition-colors duration-300"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="label-text block mb-2">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full border-b border-border bg-transparent py-3 font-sans text-foreground placeholder:text-muted-foreground/40
                               focus:outline-none focus:border-primary transition-colors duration-300"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="label-text block mb-2">Message</label>
                  <textarea
                    rows={4}
                    required
                    className="w-full border-b border-border bg-transparent py-3 font-sans text-foreground placeholder:text-muted-foreground/40
                               focus:outline-none focus:border-primary transition-colors duration-300 resize-none"
                    placeholder="Tell us about your objectives"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 px-8 py-4 border border-primary text-primary label-text
                             hover:bg-primary hover:text-primary-foreground transition-all duration-500 group mt-4"
                >
                  Send Message
                  <Send size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
