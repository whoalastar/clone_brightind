import { useLanguage } from "@/i18n/LanguageContext";
import { useGsapSection } from "@/hooks/useGsap";

const DecisionGapSection = () => {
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
            <span className="subheading">{t.decisionGap.subheading}</span>
            <h2 className="mb-4">{t.decisionGap.title}</h2>
            <p>{t.decisionGap.desc}</p>
          </div>
        </div>
        <div className="row">
          <div className="col-md-6 mb-4" data-gsap="fade-right">
            <div
              className="bg-white p-4 p-md-5 h-100"
              style={{ border: "1px solid #eee" }}
            >
              <h4
                className="mb-4"
                style={{
                  color: "#999",
                  fontWeight: 600,
                  fontSize: "14px",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                }}
              >
                {t.decisionGap.whatIsHappening}
              </h4>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {t.decisionGap.gaps.map((g, i) => (
                  <li key={i} className="mb-3 d-flex align-items-start">
                    <span
                      className="ion-ios-close-circle mr-3"
                      style={{
                        color: "#dc3545",
                        fontSize: "20px",
                        marginTop: "2px",
                      }}
                    ></span>
                    <span style={{ color: "#666" }}>{g.current}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-md-6 mb-4" data-gsap="fade-left" data-delay="0.2">
            <div
              className="p-4 p-md-5 h-100"
              style={{
                background: "#3e64ff",
                color: "#fff",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <img
                src="/template/images/bg_5.jpg"
                alt=""
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  mixBlendMode: "overlay",
                  opacity: 0.3,
                }}
              />
              <div style={{ position: "relative", zIndex: 1 }}>
                <h4
                  className="mb-4"
                  style={{
                    color: "rgba(255,255,255,0.6)",
                    fontWeight: 600,
                    fontSize: "14px",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                  }}
                >
                  {t.decisionGap.whatShouldBeDone}
                </h4>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {t.decisionGap.gaps.map((g, i) => (
                    <li key={i} className="mb-3 d-flex align-items-start">
                      <span
                        className="ion-ios-checkmark-circle mr-3"
                        style={{
                          color: "#fff",
                          fontSize: "20px",
                          marginTop: "2px",
                        }}
                      ></span>
                      <span
                        style={{
                          color: "rgba(255,255,255,0.9)",
                          fontWeight: 500,
                        }}
                      >
                        {g.ideal}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DecisionGapSection;
