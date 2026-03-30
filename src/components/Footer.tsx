import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16 md:py-20">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          <div>
            <img src={logo} alt="Bright Indonesia Consulting" className="h-8 brightness-0 invert mb-4" />
            <p className="text-sm font-sans font-light text-primary-foreground/60 max-w-xs">
              Investment-focused research and strategic advisory in Indonesia.
            </p>
            <p className="text-xs font-sans text-primary-foreground/40 mt-4">
              Menara Thamrin, Suite 505, 5th Floor<br />
              Jl. M.H. Thamrin Kav. 3, Menteng<br />
              Central Jakarta 10250, Indonesia
            </p>
          </div>

          <div className="flex gap-12 md:gap-16">
            <div className="space-y-3">
              <p className="text-xs font-sans font-medium uppercase tracking-[0.2em] text-primary-foreground/40">Navigate</p>
              <a href="#executive-summary" className="block text-sm font-sans text-primary-foreground/70 hover:text-primary-foreground transition-colors">About</a>
              <a href="#services" className="block text-sm font-sans text-primary-foreground/70 hover:text-primary-foreground transition-colors">Services</a>
              <a href="#approach" className="block text-sm font-sans text-primary-foreground/70 hover:text-primary-foreground transition-colors">Approach</a>
              <a href="#contact" className="block text-sm font-sans text-primary-foreground/70 hover:text-primary-foreground transition-colors">Contact</a>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-sans font-medium uppercase tracking-[0.2em] text-primary-foreground/40">Contact</p>
              <p className="text-sm font-sans text-primary-foreground/70">+62 21 2302800</p>
              <p className="text-sm font-sans text-primary-foreground/70">suanning@bright-consulting.co.id</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-sans text-primary-foreground/40">
            © {new Date().getFullYear()} Bright Indonesia Consulting. All rights reserved.
          </p>
          <p className="text-xs font-sans text-primary-foreground/30">
            No part of this document may be reproduced without prior written permission.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
