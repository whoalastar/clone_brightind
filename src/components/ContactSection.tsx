import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useGsapSection } from "@/hooks/useGsap";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLanguage();
  const sectionRef = useGsapSection();

  return (
    <section
      id="contact"
      className="ftco-section contact-section"
      ref={sectionRef as React.RefObject<HTMLElement>}
    >
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div
            className="col-md-8 text-center heading-section ftco-animate"
            data-gsap="fade-up"
          >
            <span className="subheading">{t.contact.subheading}</span>
            <h2 className="mb-4">{t.contact.title}</h2>
            <p>{t.contact.desc}</p>
          </div>
        </div>
        <div className="row d-flex mb-5 contact-info">
          <div className="col-md-4 d-flex" data-gsap="fade-up" data-delay="0">
            <div
              className="bg-light d-flex align-self-stretch box p-4 ftco-animate"
              style={{ width: "100%" }}
            >
              <p>
                <span
                  className="icon-map-marker"
                  style={{ fontSize: "24px", color: "#3e64ff" }}
                ></span>
                <br />
                <strong>{t.contact.address}</strong>
                <br />
                Jl. Gajah Mada No 174, Keagungan, Kec. Taman Sari, Kota Adm.
                Jakarta Barat, Provinsi DKI Jakarta 11130
              </p>
            </div>
          </div>
          <div
            className="col-md-4 d-flex"
            data-gsap="fade-up"
            data-delay="0.15"
          >
            <div
              className="bg-light d-flex align-self-stretch box p-4 ftco-animate"
              style={{ width: "100%" }}
            >
              <p>
                <span
                  className="icon-phone"
                  style={{ fontSize: "24px", color: "#3e64ff" }}
                ></span>
                <br />
                <strong>{t.contact.phone}</strong>
                <br />
                <a
                  href="https://wa.me/62895616990704"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +62 895-6169-90704
                </a>
              </p>
            </div>
          </div>
          <div className="col-md-4 d-flex" data-gsap="fade-up" data-delay="0.3">
            <div
              className="bg-light d-flex align-self-stretch box p-4 ftco-animate"
              style={{ width: "100%" }}
            >
              <p>
                <span
                  className="icon-envelope"
                  style={{ fontSize: "24px", color: "#3e64ff" }}
                ></span>
                <br />
                <strong>{t.contact.email}</strong>
                <br />
                <a href="mailto:advisory@brightindonesiaconsulting.com">
                  advisory@brightindonesiaconsulting.com
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="row block-9">
          <div
            className="col-md-6 order-md-last d-flex"
            data-gsap="fade-left"
            data-delay="0.2"
          >
            {submitted ? (
              <div className="bg-light p-5 contact-form d-flex align-items-center justify-content-center w-100">
                <div className="text-center">
                  <h3 style={{ color: "#3e64ff" }}>{t.contact.thankYou}</h3>
                  <p>{t.contact.inTouch}</p>
                </div>
              </div>
            ) : (
              <form
                className="bg-light p-5 contact-form"
                style={{ width: "100%" }}
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const name = formData.get("name");
                  const email = formData.get("email");
                  const subject = formData.get("subject");
                  const message = formData.get("message");

                  const whatsappMessage = `Hello Bright Indonesia Consulting,%0A%0AName: ${name}%0AEmail: ${email}%0ASubject: ${subject}%0AMessage: ${message}`;
                  window.open(
                    `https://wa.me/62895616990704?text=${whatsappMessage}`,
                    "_blank",
                  );
                  setSubmitted(true);
                }}
              >
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder={t.contact.yourName}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder={t.contact.yourEmail}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    className="form-control"
                    placeholder={t.contact.subject}
                  />
                </div>
                <div className="form-group">
                  <textarea
                    name="message"
                    cols={30}
                    rows={7}
                    className="form-control"
                    placeholder={t.contact.message}
                    required
                  ></textarea>
                </div>
                <div className="form-group">
                  <input
                    type="submit"
                    value={t.contact.sendMessage}
                    className="btn btn-primary py-3 px-5"
                  />
                </div>
              </form>
            )}
          </div>
          <div className="col-md-6 d-flex" data-gsap="fade-right">
            <div
              className="ftco-animate"
              style={{
                width: "100%",
                backgroundImage: "url(/template/images/bg_3.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "400px",
              }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
