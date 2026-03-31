import { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useGsapSection } from "@/hooks/useGsap";

const ExecutiveSummary = () => {
  const [activeTab, setActiveTab] = useState("mission");
  const [counters, setCounters] = useState({
    clients: 0,
    reports: 0,
    years: 0,
  });
  const counterRef = useRef<HTMLDivElement>(null);
  const counted = useRef(false);
  const { t } = useLanguage();
  const sectionRef = useGsapSection();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !counted.current) {
          counted.current = true;
          const targets = { clients: 150, reports: 200, years: 10 };
          const duration = 2000;
          const steps = 60;
          const interval = duration / steps;
          let step = 0;
          const timer = setInterval(() => {
            step++;
            const progress = step / steps;
            setCounters({
              clients: Math.round(targets.clients * progress),
              reports: Math.round(targets.reports * progress),
              years: Math.round(targets.years * progress),
            });
            if (step >= steps) clearInterval(timer);
          }, interval);
        }
      },
      { threshold: 0.3 },
    );
    if (counterRef.current) observer.observe(counterRef.current);
    return () => observer.disconnect();
  }, []);

  const tabs: Record<string, string> = {
    mission: t.executive.missionText,
    vision: t.executive.visionText,
    value: t.executive.valueText,
  };

  return (
    <>
      {/* Consulting Form + Services Overview */}
      <section
        className="ftco-section ftco-no-pt ftco-no-pb ftco-consult"
        id="about"
        ref={sectionRef as React.RefObject<HTMLElement>}
      >
        <div className="container">
          <div className="row d-flex no-gutters align-items-stretch consult-wrap">
            {/* Left: Quick Contact */}
            <div
              className="col-md-5 wrap-about align-items-stretch d-flex"
              data-gsap="fade-right"
            >
              <div className="ftco-animate bg-primary align-self-stretch px-4 py-5 w-100">
                <h2
                  className="heading-white mb-4"
                  style={{ color: "#fff", fontWeight: 600 }}
                >
                  {t.executive.freeConsulting}
                </h2>
                <form
                  className="appointment-form ftco-animate"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    const name = formData.get("firstName");
                    const service = formData.get("service");
                    const phone = formData.get("phone");
                    const message = formData.get("message");
                    const whatsappMessage = `${t.executive.whatsappGreeting}%0A%0AName: ${name}%0AService: ${service}%0APhone: ${phone}%0AMessage: ${message}`;
                    window.open(
                      `https://wa.me/62895616990704?text=${whatsappMessage}`,
                      "_blank",
                    );
                  }}
                >
                  <div className="form-group">
                    <input
                      type="text"
                      name="firstName"
                      className="form-control"
                      placeholder={t.executive.yourName}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <div className="form-field">
                      <div className="select-wrap">
                        <div className="icon">
                          <span className="ion-ios-arrow-down"></span>
                        </div>
                        <select
                          name="service"
                          className="form-control"
                          defaultValue=""
                        >
                          <option value="">{t.executive.selectService}</option>
                          <option value="Market Intelligence">
                            {t.executive.marketIntelligence}
                          </option>
                          <option value="Strategy Advisory">
                            {t.executive.strategyAdvisory}
                          </option>
                          <option value="Investment Due Diligence">
                            {t.executive.investmentDueDiligence}
                          </option>
                          <option value="Regulatory Analysis">
                            {t.executive.regulatoryAnalysis}
                          </option>
                          <option value="Other">
                            {t.executive.otherServices}
                          </option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="form-group">
                    <input
                      type="text"
                      name="phone"
                      className="form-control"
                      placeholder={t.executive.phone}
                    />
                  </div>
                  <div className="form-group">
                    <textarea
                      name="message"
                      cols={30}
                      rows={2}
                      className="form-control"
                      placeholder={t.executive.message}
                    ></textarea>
                  </div>
                  <div className="form-group">
                    <input
                      type="submit"
                      value={t.executive.requestQuote}
                      className="btn btn-secondary py-3 px-4"
                    />
                  </div>
                </form>
              </div>
            </div>
            {/* Right: Services Overview */}
            <div
              className="col-md-7 wrap-about ftco-animate align-items-stretch d-flex"
              data-gsap="fade-left"
              data-delay="0.2"
            >
              <div className="bg-white p-5">
                <h2 className="mb-4">
                  {t.executive.servicesTitle} <br />
                  {t.executive.servicesTitleBr}
                </h2>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="services">
                      <div className="icon mt-2 d-flex align-items-center">
                        <span className="flaticon-collaboration"></span>
                      </div>
                      <div className="text media-body">
                        <h3>{t.executive.marketIntelligenceTitle}</h3>
                        <p>{t.executive.marketIntelligenceDesc}</p>
                      </div>
                    </div>
                    <div className="services">
                      <div className="icon mt-2">
                        <span className="flaticon-analysis"></span>
                      </div>
                      <div className="text media-body">
                        <h3>{t.executive.strategicAdvisoryTitle}</h3>
                        <p>{t.executive.strategicAdvisoryDesc}</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="services">
                      <div className="icon mt-2">
                        <span className="flaticon-search-engine"></span>
                      </div>
                      <div className="text media-body">
                        <h3>{t.executive.investmentSupportTitle}</h3>
                        <p>{t.executive.investmentSupportDesc}</p>
                      </div>
                    </div>
                    <div className="services">
                      <div className="icon mt-2">
                        <span className="flaticon-handshake"></span>
                      </div>
                      <div className="text media-body">
                        <h3>{t.executive.regulatoryEvaluationTitle}</h3>
                        <p>{t.executive.regulatoryEvaluationDesc}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="ftco-intro ftco-no-pb img"
        style={{ backgroundImage: "url(/template/images/bg_3.jpg)" }}
      >
        <div className="container">
          <div className="row justify-content-center">
            <div
              className="col-md-10 text-center heading-section heading-section-white ftco-animate"
              data-gsap="zoom-in"
            >
              <h2 className="mb-0">{t.executive.ctaBanner}</h2>
            </div>
          </div>
        </div>
      </section>

      {/* About Section with Tabs + Counters */}
      <section
        className="ftco-section ftco-about ftco-no-pt ftco-no-pb ftco-counter"
        id="section-counter"
      >
        <div className="container consult-wrap">
          <div className="row d-flex align-items-stretch">
            <div
              className="col-md-6 wrap-about align-items-stretch d-flex"
              data-gsap="fade-right"
            >
              <div
                className="img"
                style={{ backgroundImage: "url(/template/images/about.jpg)" }}
              ></div>
            </div>
            <div
              className="col-md-6 wrap-about ftco-animate py-md-5 pl-md-5"
              data-gsap="fade-left"
              data-delay="0.2"
            >
              <div className="heading-section mb-4">
                <span className="subheading">
                  {t.executive.welcomeSubheading}
                </span>
                <h2>{t.executive.welcomeTitle}</h2>
              </div>
              <p>{t.executive.welcomeDesc}</p>
              <div className="tabulation-2 mt-4">
                <ul className="nav nav-pills nav-fill d-md-flex d-block">
                  <li className="nav-item">
                    <button
                      className={`nav-link py-2 react-tab-link${activeTab === "mission" ? " active" : ""}`}
                      onClick={() => setActiveTab("mission")}
                    >
                      <span className="ion-ios-home mr-2"></span>{" "}
                      {t.executive.ourMission}
                    </button>
                  </li>
                  <li className="nav-item px-lg-2">
                    <button
                      className={`nav-link py-2 react-tab-link${activeTab === "vision" ? " active" : ""}`}
                      onClick={() => setActiveTab("vision")}
                    >
                      <span className="ion-ios-person mr-2"></span>{" "}
                      {t.executive.ourVision}
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className={`nav-link py-2 react-tab-link${activeTab === "value" ? " active" : ""}`}
                      onClick={() => setActiveTab("value")}
                    >
                      <span className="ion-ios-mail mr-2"></span>{" "}
                      {t.executive.ourValue}
                    </button>
                  </li>
                </ul>
                <div className="tab-content bg-light rounded mt-2">
                  <div
                    className="tab-pane container p-0 active"
                    style={{ display: "block" }}
                  >
                    <p>{tabs[activeTab]}</p>
                  </div>
                </div>
              </div>
              <div className="row mt-5" ref={counterRef}>
                <div className="col-md d-flex justify-content-center counter-wrap ftco-animate">
                  <div className="block-18">
                    <div className="icon">
                      <span className="flaticon-doctor"></span>
                    </div>
                    <div className="text">
                      <strong className="number">{counters.clients}+</strong>
                      <span>{t.executive.happyClients}</span>
                    </div>
                  </div>
                </div>
                <div className="col-md d-flex justify-content-center counter-wrap ftco-animate">
                  <div className="block-18">
                    <div className="icon">
                      <span className="flaticon-doctor"></span>
                    </div>
                    <div className="text">
                      <strong className="number">{counters.reports}+</strong>
                      <span>{t.executive.reportsDelivered}</span>
                    </div>
                  </div>
                </div>
                <div className="col-md d-flex justify-content-center counter-wrap ftco-animate">
                  <div className="block-18">
                    <div className="icon">
                      <span className="flaticon-doctor"></span>
                    </div>
                    <div className="text">
                      <strong className="number">{counters.years}+</strong>
                      <span>{t.executive.yearsExperience}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ExecutiveSummary;
