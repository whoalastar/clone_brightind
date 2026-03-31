import { useLanguage } from "@/i18n/LanguageContext";
import { useGsapSection } from "@/hooks/useGsap";

const images = [
  "/template/images/project-1.jpg",
  "/template/images/project-2.jpg",
  "/template/images/project-3.jpg",
  "/template/images/project-4.jpg",
  "/template/images/project-5.jpg",
  "/template/images/project-6.jpg",
];

const OpportunitySection = () => {
  const { t } = useLanguage();
  const sectionRef = useGsapSection();

  return (
    <section
      className="ftco-section"
      ref={sectionRef as React.RefObject<HTMLElement>}
    >
      <div className="container">
        <div className="row no-gutters justify-content-center mb-5">
          <div
            className="col-md-6 text-center heading-section ftco-animate"
            data-gsap="fade-up"
          >
            <span className="subheading">{t.opportunity.subheading}</span>
            <h2 className="mb-4">{t.opportunity.title}</h2>
            <p>{t.opportunity.desc}</p>
          </div>
        </div>
        <div className="row">
          {t.opportunity.projects.map((project, i) => (
            <div
              className="col-md-4"
              key={i}
              data-gsap="fade-up"
              data-delay={String(i * 0.1)}
            >
              <div className="project">
                <div
                  className="img rounded mb-4"
                  style={{ backgroundImage: `url(${images[i]})` }}
                ></div>
                <div className="text w-100 text-center">
                  <span className="cat">{project.category}</span>
                  <h3>
                    <a href="#services">{project.title}</a>
                  </h3>
                  <p>{project.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OpportunitySection;
