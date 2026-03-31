import { useLanguage } from "@/i18n/LanguageContext";
import { useGsapSection } from "@/hooks/useGsap";

const icons = [
  "flaticon-analysis",
  "flaticon-rating",
  "flaticon-search-engine",
  "flaticon-business",
  "flaticon-money",
  "flaticon-insurance",
];

const DeliverablesSection = () => {
  const { t } = useLanguage();
  const sectionRef = useGsapSection();

  return (
    <section
      className="ftco-section"
      ref={sectionRef as React.RefObject<HTMLElement>}
    >
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div
            className="col-md-8 text-center heading-section ftco-animate"
            data-gsap="fade-up"
          >
            <span className="subheading">{t.deliverables.subheading}</span>
            <h2 className="mb-4">{t.deliverables.title}</h2>
            <p>{t.deliverables.desc}</p>
          </div>
        </div>
        <div className="row">
          {t.deliverables.items.map((label, i) => (
            <div
              className="col-md-4 col-lg-4 mb-4"
              key={i}
              data-gsap="zoom-in"
              data-delay={String(i * 0.1)}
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
                <h3>{label}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeliverablesSection;
