import React from "react";
import aboutHero from "../assets/aboutHero.png";
import aboutImg from "../assets/about.png";
import { useTranslation } from "react-i18next";
import "../i18n";

const whatsappIntl = "212675688815";

const About = () => {
  const { t } = useTranslation();

  const values = t("about.values.items", { returnObjects: true });
  const services = t("about.services.list", { returnObjects: true });
  const faqs = t("about.faq.items", { returnObjects: true });

  return (
    <>
      {/* HERO */}
      <section className="container1 hero fade-in">
        <div className="hero-content">
          <h1>{t("about.hero.title")}</h1>
          <p className="hero-subtitle">{t("about.hero.subtitle")}</p>

          <div className="hero-buttons">
            <a href="/contact">
              <button>{t("about.hero.contact")}</button>
            </a>
            <a href="/services">
              <button className="secondary-btn">
                {t("about.hero.services")}
              </button>
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src={aboutHero}
            alt="About GRAM SERVICES"
            className="float-animation"
          />
        </div>
      </section>

      {/* MISSION */}
      <section className="container gram-block gram-section slide-up text-center">
        <center><h2 className="gram-title">{t("about.mission.title")}</h2>
        <p className="gram-sub">{t("about.mission.text")}</p></center>
      </section>

      {/* VALUES */}
      <section className="container gram-block gram-section slide-up">
       <center> <div className="gram-head text-center">
          <h2 className="gram-title">{t("about.values.title")}</h2>
        </div>

        <div className="gram-grid gram-grid-3">
          {values.map((v, idx) => (
            <div
              key={idx}
              className="gram-card gram-card-icon fade-in"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <span className="gram-iconBubble">{v.icon}</span>
              <div>
                <h4 className="gram-cardTitle">{v.title}</h4>
                <p className="gram-cardText">{v.desc}</p>
              </div>
            </div>
          ))}
        </div></center>
      </section>

      {/* SERVICES */}
      <section className=" hero container gram-block gram-section slide-up">
      
      <div>
          <h2 className="gram-title">{t("about.services.title")}</h2>
        
        <ul className="gram-list">
          {services.map((s, idx) => (
            <li key={idx}>
              <span className="gram-bullet">✓</span>
              {s}
            </li>
          ))}
        </ul></div>
        <div className="hero-imageA">
          <center>
          <img
            src={aboutImg}
            alt="About GRAM SERVICES"
            className="float-animation"
          /></center>
        </div>
      </section>

      {/* FAQ */}
      <section className="container gram-block gram-section slide-up">
        <center><div className="gram-head">
          <h2 className="gram-title">{t("about.faq.title")}</h2>
        </div>

        <div className="gram-faq">
          {faqs.map((f, idx) => (
            <details key={idx} className="gram-faqItem">
              <summary className="gram-faqQ">{f.q}</summary>
              <p className="gram-faqA">{f.a}</p>
            </details>
          ))}
        </div></center>
      </section>

      {/* CTA */}
      <section className="container gram-block gram-section text-center fade-in">
        <center><h2 className="gram-title">{t("about.cta.title")}</h2>
        <p className="gram-sub">{t("about.cta.sub")}</p>

        <a
          href={`https://wa.me/${whatsappIntl}`}
          target="_blank"
          rel="noreferrer"
        >
          <button className="btn">
            {t("about.cta.whatsapp")}
          </button>
        </a></center>
      </section>
    </>
  );
};

export default About;
