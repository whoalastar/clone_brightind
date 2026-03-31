import { useLanguage } from "@/i18n/LanguageContext";
import { useGsapSection, useGsapParallax } from "@/hooks/useGsap";

const ClosingSection = () => {
  const { t } = useLanguage();
  const sectionRef = useGsapSection();
  const parallaxRef = useGsapParallax(0.3);

  return (
    <section
      className="ftco-intro"
      style={{
        backgroundImage: "url(/template/images/bg_3.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
      ref={(el) => {
        (sectionRef as React.MutableRefObject<HTMLElement | null>).current = el;
        (parallaxRef as React.MutableRefObject<HTMLElement | null>).current =
          el;
      }}
    >
      <div
        className="overlay"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.7)",
        }}
      ></div>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div className="row justify-content-center">
          <div className="col-md-9 text-center" style={{ padding: "80px 0" }}>
            <h2
              style={{
                color: "#fff",
                fontSize: "36px",
                fontWeight: 700,
                marginBottom: "20px",
              }}
              data-gsap="fade-up"
            >
              {t.closing.title}
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.8)",
                fontSize: "18px",
                lineHeight: 1.8,
                marginBottom: "15px",
              }}
              data-gsap="fade-up"
              data-delay="0.15"
            >
              {t.closing.text1}
            </p>
            <p
              style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: "16px",
                lineHeight: 1.8,
                marginBottom: "30px",
              }}
              data-gsap="fade-up"
              data-delay="0.3"
            >
              {t.closing.text2}
            </p>
            <p className="mb-0" data-gsap="zoom-in" data-delay="0.45">
              <a href="#contact" className="btn btn-primary py-3 px-5">
                {t.closing.cta}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClosingSection;
