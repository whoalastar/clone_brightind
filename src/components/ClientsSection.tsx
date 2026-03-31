import { useLanguage } from "@/i18n/LanguageContext";
import { useGsapSection } from "@/hooks/useGsap";

const icons = [
  "flaticon-insurance",
  "flaticon-analysis",
  "flaticon-collaboration",
  "flaticon-handshake",
  "flaticon-rating",
];

const ClientsSection = () => {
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
            <span className="subheading">{t.clients.subheading}</span>
            <h2 className="mb-4">{t.clients.title}</h2>
            <p>{t.clients.desc}</p>
          </div>
        </div>
        <div className="row justify-content-center">
          {t.clients.items.map((label, i) => (
            <div
              className="col-md-4 col-lg mb-4"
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
                <h3 style={{ fontSize: "18px" }}>{label}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
