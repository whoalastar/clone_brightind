import logo from "@/assets/logo.png";
import { useLanguage } from "@/i18n/LanguageContext";
import { useGsapSection } from "@/hooks/useGsap";

const Footer = () => {
  const { t } = useLanguage();
  const sectionRef = useGsapSection();

  return (
    <footer className="ftco-footer ftco-bg-dark ftco-section" ref={sectionRef}>
      <div className="container">
        <div className="row mb-5">
          <div className="col-md" data-gsap="fade-up" data-delay="0">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2">
                <img
                  src={logo}
                  alt="Bright Indonesia Consulting"
                  style={{ height: "32px", filter: "brightness(0) invert(1)" }}
                />
              </h2>
              <p>{t.footer.desc}</p>
            </div>
          </div>
          <div className="col-md" data-gsap="fade-up" data-delay="0.1">
            <div className="ftco-footer-widget mb-4 ml-md-5">
              <h2 className="ftco-heading-2">{t.footer.quickLinks}</h2>
              <ul className="list-unstyled">
                <li>
                  <a href="#executive-summary">
                    <span className="ion-ios-arrow-round-forward mr-2"></span>
                    {t.footer.about}
                  </a>
                </li>
                <li>
                  <a href="#services">
                    <span className="ion-ios-arrow-round-forward mr-2"></span>
                    {t.footer.services}
                  </a>
                </li>
                <li>
                  <a href="#approach">
                    <span className="ion-ios-arrow-round-forward mr-2"></span>
                    {t.footer.approach}
                  </a>
                </li>
                <li>
                  <a href="#contact">
                    <span className="ion-ios-arrow-round-forward mr-2"></span>
                    {t.footer.contact}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-md" data-gsap="fade-up" data-delay="0.2">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2">{t.footer.servicesTitle}</h2>
              <ul className="list-unstyled">
                <li>
                  <a href="#services">
                    <span className="ion-ios-arrow-round-forward mr-2"></span>
                    {t.footer.marketIntelligence}
                  </a>
                </li>
                <li>
                  <a href="#services">
                    <span className="ion-ios-arrow-round-forward mr-2"></span>
                    {t.footer.strategicAdvisory}
                  </a>
                </li>
                <li>
                  <a href="#services">
                    <span className="ion-ios-arrow-round-forward mr-2"></span>
                    {t.footer.investmentSupport}
                  </a>
                </li>
                <li>
                  <a href="#services">
                    <span className="ion-ios-arrow-round-forward mr-2"></span>
                    {t.footer.dueDiligence}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-md" data-gsap="fade-up" data-delay="0.3">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2">{t.footer.haveAQuestion}</h2>
              <div className="block-23 mb-3">
                <ul>
                  <li>
                    <span className="icon icon-map-marker"></span>
                    <span className="text">
                      Jl. Gajah Mada No 174, Keagungan, Kec. Taman Sari, Kota
                      Adm. Jakarta Barat, DKI Jakarta 11130
                    </span>
                  </li>
                  <li>
                    <a
                      href="https://wa.me/62895616990704"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="icon icon-phone"></span>
                      <span className="text">+62 895-6169-90704</span>
                    </a>
                  </li>
                  <li>
                    <a href="mailto:advisory@brightindonesiaconsulting.com">
                      <span className="icon icon-envelope"></span>
                      <span className="text">
                        advisory@brightindonesiaconsulting.com
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12 text-center">
            <p>
              &copy; {new Date().getFullYear()} {t.footer.copyright}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
