import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useGsapSection } from "@/hooks/useGsap";

const icons = [
  "flaticon-analysis",
  "flaticon-money",
  "flaticon-search-engine",
  "flaticon-collaboration",
  "flaticon-rating",
  "flaticon-insurance",
];

const images = [
  "/template/images/project-2.jpg",
  "/template/images/project-3.jpg",
  "/template/images/project-4.jpg",
  "/template/images/project-5.jpg",
  "/template/images/project-6.jpg",
  "/template/images/project-1.jpg",
];

const ServicesSection = () => {
  const [activeService, setActiveService] = useState(0);
  const { t } = useLanguage();
  const sectionRef = useGsapSection();

  return (
    <section
      className="ftco-section ftco-no-pt"
      id="services"
      ref={sectionRef as React.RefObject<HTMLElement>}
    >
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div
            className="col-md-8 text-center heading-section ftco-animate"
            data-gsap="fade-up"
          >
            <span className="subheading">{t.services.subheading}</span>
            <h2 className="mb-4">{t.services.title}</h2>
            <p>{t.services.desc}</p>
          </div>
        </div>
        <div className="row tabulation mt-4 ftco-animate">
          <div className="col-md-4" data-gsap="fade-right">
            <ul className="nav nav-pills nav-fill d-md-flex d-block flex-column">
              {t.services.items.map((s, i) => (
                <li className="nav-item text-left" key={i}>
                  <button
                    className={`nav-link py-4 w-100 text-left service-tab-link${i === activeService ? " active" : ""}`}
                    onClick={() => setActiveService(i)}
                    style={{ textAlign: "left" }}
                  >
                    <span className={`${icons[i]} mr-2`}></span> {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-md-8" data-gsap="fade-left" data-delay="0.2">
            <div className="tab-content">
              <div
                className="tab-pane container p-0 active"
                style={{ display: "block" }}
              >
                <div
                  className="img"
                  style={{
                    backgroundImage: `url(${images[activeService]})`,
                    width: "100%",
                    height: "400px",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    marginBottom: "20px",
                  }}
                ></div>
                <h3>
                  <a href="#contact">{t.services.items[activeService].title}</a>
                </h3>
                <p>{t.services.items[activeService].desc}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
