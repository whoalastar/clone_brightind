import { useLanguage } from "@/i18n/LanguageContext";
import { useGsapSection } from "@/hooks/useGsap";

const nums = ["01", "02", "03", "04", "05"];

const MethodologySection = () => {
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
            <span className="subheading">{t.methodology.subheading}</span>
            <h2 className="mb-4">{t.methodology.title}</h2>
            <p>{t.methodology.desc}</p>
          </div>
        </div>
        <div className="row">
          {t.methodology.steps.map((step, i) => (
            <div
              className="col-md-4 col-lg mb-4"
              key={i}
              data-gsap="fade-up"
              data-delay={String(i * 0.1)}
            >
              <div
                className="text-center p-4 ftco-animate"
                style={{
                  background: "#fff",
                  border: "1px solid #eee",
                  height: "100%",
                  transition: "all 0.3s ease",
                }}
              >
                <div className="mb-3">
                  <strong
                    className="number"
                    style={{
                      fontSize: "50px",
                      color: "#3e64ff",
                      fontWeight: 400,
                      lineHeight: 1,
                    }}
                  >
                    {nums[i]}
                  </strong>
                </div>
                <h3 style={{ fontSize: "20px", fontWeight: 600 }}>
                  {step.title}
                </h3>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MethodologySection;
