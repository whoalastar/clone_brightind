import { useLanguage } from "@/i18n/LanguageContext";
import { useGsapSection } from "@/hooks/useGsap";

const icons = [
  "flaticon-collaboration",
  "flaticon-analysis",
  "flaticon-search-engine",
  "flaticon-handshake",
  "flaticon-insurance",
  "flaticon-rating",
];

const WhyChooseUsSection = () => {
  const { t } = useLanguage();
  const sectionRef = useGsapSection();

  return (
    <section
      className="ftco-section"
      style={{ background: "#f8f9fa" }}
      ref={sectionRef as React.RefObject<HTMLElement>}
    >
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div
            className="col-md-8 text-center heading-section ftco-animate"
            data-gsap="fade-up"
          >
            <span className="subheading">{t.whyChooseUs.subheading}</span>
            <h2 className="mb-4">{t.whyChooseUs.title}</h2>
            <p>{t.whyChooseUs.desc}</p>
          </div>
        </div>
        <div className="row">
          {t.whyChooseUs.reasons.map((r, i) => (
            <div
              className="col-md-4 mb-4"
              key={i}
              data-gsap="fade-up"
              data-delay={String(i * 0.1)}
            >
              <div
                className="services-2 ftco-animate"
                style={{
                  background: "#fff",
                  border: "1px solid #eee",
                  height: "100%",
                }}
              >
                <div className="icon mb-3">
                  <span className={icons[i]}></span>
                </div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
