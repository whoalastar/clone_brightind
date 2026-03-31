import { useLanguage } from "@/i18n/LanguageContext";
import { useGsapSection } from "@/hooks/useGsap";

const icons = [
  "flaticon-collaboration",
  "flaticon-analysis",
  "flaticon-search-engine",
  "flaticon-handshake",
];

const ApproachSection = () => {
  const { t } = useLanguage();
  const sectionRef = useGsapSection();

  return (
    <section
      className="ftco-section"
      id="approach"
      ref={sectionRef as React.RefObject<HTMLElement>}
    >
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div
            className="col-md-8 text-center heading-section ftco-animate"
            data-gsap="fade-up"
          >
            <span className="subheading">{t.approach.subheading}</span>
            <h2 className="mb-4">{t.approach.title}</h2>
            <p>{t.approach.desc}</p>
          </div>
        </div>
        <div className="row">
          {t.approach.items.map((item, i) => (
            <div
              className="col-md-6 col-lg-3 mb-4"
              key={i}
              data-gsap="flip-up"
              data-delay={String(i * 0.12)}
            >
              <div
                className="services-2 text-center ftco-animate"
                style={{
                  background: "#fff",
                  border: "1px solid #eee",
                  height: "100%",
                }}
              >
                <div className="icon mb-3">
                  <span className={icons[i]}></span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
