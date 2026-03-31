import { useState, useEffect, useRef } from "react";
import logo from "@/assets/logo.png";
import { useLanguage } from "@/i18n/LanguageContext";
import gsap from "gsap";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const topBarRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    if (topBarRef.current) {
      tl.from(topBarRef.current, {
        y: -30,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
      });
    }
    if (navRef.current) {
      tl.from(
        navRef.current,
        { y: -20, opacity: 0, duration: 0.5, ease: "power2.out" },
        "-=0.3",
      );
    }
  }, []);

  const navItems = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.approach, href: "#approach" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <>
      {/* Top Bar */}
      <div
        className="bg-top navbar-light d-flex flex-column-reverse"
        ref={topBarRef}
      >
        <div className="container py-3">
          <div className="row no-gutters d-flex align-items-center align-items-stretch">
            <div className="col-md-4 d-flex align-items-center py-4">
              <a className="navbar-brand" href="#home">
                <img
                  src={logo}
                  alt="Bright Indonesia Consulting"
                  style={{ height: "50px", width: "auto" }}
                />
              </a>
            </div>
            <div className="col-lg-8 d-block">
              <div className="row d-flex">
                <div className="col-md-5 d-flex topper align-items-center align-items-stretch py-md-4">
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="ion-ios-paper-plane"></span>
                  </div>
                  <div className="text" style={{ whiteSpace: "nowrap" }}>
                    <span>{t.nav.email}</span>
                    <span style={{ fontSize: "13px" }}>
                      advisory@brightindonesiaconsulting.com
                    </span>
                  </div>
                </div>
                <div className="col-md-4 d-flex topper align-items-center align-items-stretch py-md-4">
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="ion-ios-call"></span>
                  </div>
                  <div className="text" style={{ whiteSpace: "nowrap" }}>
                    <span>{t.nav.call}</span>
                    <span>+62 895-6169-90704</span>
                  </div>
                </div>
                <div className="col-md-3 d-flex topper align-items-center align-items-stretch py-md-4">
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="ion-ios-time"></span>
                  </div>
                  <div className="text" style={{ whiteSpace: "nowrap" }}>
                    <span>{t.nav.workingHours}</span>
                    <span>{t.nav.workingHoursValue}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="top-social-menu py-2 bg-light">
          <div className="container">
            <div className="row">
              <div className="col">
                <p className="social mb-0">
                  <a
                    href="https://wa.me/62895616990704"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="ion-logo-whatsapp"></i>
                    <span className="sr-only">WhatsApp</span>
                  </a>
                  <a href="mailto:advisory@brightindonesiaconsulting.com">
                    <i className="ion-ios-mail"></i>
                    <span className="sr-only">Email</span>
                  </a>
                </p>
              </div>
              <div className="col text-right d-flex align-items-center justify-content-end">
                <a href="#contact" className="btn-link mr-3">
                  {t.nav.requestQuote}
                </a>
                <button
                  onClick={() => setLang(lang === "en" ? "id" : "en")}
                  className="btn btn-sm btn-outline-secondary"
                  style={{
                    fontSize: "12px",
                    padding: "2px 10px",
                    minWidth: "40px",
                  }}
                >
                  {lang === "en" ? "ID" : "EN"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav
        className="navbar navbar-expand-lg navbar-dark bg-dark ftco-navbar-light"
        id="ftco-navbar"
        ref={navRef}
      >
        <div className="container d-flex align-items-center">
          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-controls="ftco-nav"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <span className="oi oi-menu"></span> Menu
          </button>
          <div
            className={`collapse navbar-collapse${menuOpen ? " show" : ""}`}
            id="ftco-nav"
          >
            <ul className="navbar-nav mr-auto">
              {navItems.map((item, i) => (
                <li
                  className={`nav-item${i === 0 ? " active" : ""}`}
                  key={item.label}
                >
                  <a
                    href={item.href}
                    className="nav-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
