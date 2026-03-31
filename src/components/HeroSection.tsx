import { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import gsap from "gsap";

const images = ["/template/images/bg_1.jpg", "/template/images/bg_2.jpg"];
const ctaHrefs = ["#services", "#contact"];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const { t } = useLanguage();
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Animate text on slide change
  useEffect(() => {
    if (!textRef.current) return;
    const els = textRef.current.querySelectorAll(".hero-anim");
    gsap.fromTo(
      els,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" },
    );
  }, [current]);

  return (
    <section id="home" className="home-slider">
      {t.hero.slides.map((slide, i) => (
        <div
          key={i}
          className={`slider-item${i === current ? " active" : ""}`}
          style={{ backgroundImage: `url(${images[i]})` }}
        >
          <div className="overlay"></div>
          <div className="container">
            <div className="row no-gutters slider-text align-items-center justify-content-start">
              <div
                className="col-md-7 ftco-animate mb-md-5"
                ref={i === current ? textRef : undefined}
              >
                <span className="subheading hero-anim">{slide.subheading}</span>
                <h1 className="mb-4 hero-anim">{slide.heading}</h1>
                <p className="hero-anim">
                  <a
                    href={ctaHrefs[i]}
                    className="btn btn-primary px-4 py-3 mt-3"
                  >
                    {slide.cta}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}
      <div className="slider-dots">
        {images.map((_, i) => (
          <button
            key={i}
            className={`dot${i === current ? " active" : ""}`}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
