import React from "react";
import { useTranslation } from "react-i18next";
import "../i18n";

import visaImg from "../assets/visasc.png";
import translationImg from "../assets/translatesc.png";
import adminImg from "../assets/adminsc.png"; 
import servicesImg from "../assets/serv.png";

const whatsappIntl = "212675688815";

const Services = () => {
  const { t } = useTranslation();

  const services = t("services.cards", { returnObjects: true });
  const steps = t("services.process.steps", { returnObjects: true });
  const advantages = t("services.advantages.items", { returnObjects: true });
  

  return (
    <>
      {/* HEADER */}
      <section className="container1 hero fade-in">
        <div className="hero-content">
          <h1>{t("services.hero.title")}</h1>
          <p className="hero-subtitle">
            {t("services.hero.subtitle")}
          </p>
       
        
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
            src={servicesImg}
            alt="About GRAM SERVICES"
            className="float-animation"
          />
        </div>
      </section>

      {/* SERVICES LIST */}
      <section className="container gram-block gram-section fade-in">
        <div className="gram-grid gram-grid-3">
          {services.map((s, idx) => (
            <article
              key={idx}
              className="gram-card gram-serviceCard fade-in"
              style={{ animationDelay: `${idx * 0.12}s` }}
            >
              <div className="gram-serviceMedia1">
                <img
                  src={idx === 0 ? visaImg : idx === 1 ? translationImg : adminImg}
                  alt={s.title}
                  loading="lazy"
                />
              </div>

              <div className="gram-serviceBody">
                <h3 className="gram-serviceTitle">{s.title}</h3>
                <p className="gram-serviceDesc">{s.desc}</p>

                <ul className="gram-list">
                  {s.items.map((item, i) => (
                    <li key={i}>
                      <span className="gram-bullet">✓</span>
                      {item}
                    </li>
                  ))}
                </ul><br></br>
                <center><a href="/Countries"><button>{t("services.countryLink")}</button></a></center>
              </div>
            </article>
          ))}
        </div>
      </section>

    
      {/* COMMENT ÇA MARCHE */ }
      <section className="container gram-block gram-section slide-up" aria-labelledby="how-gram">
        <div className="gram-head">
          <p className="gram-kicker">Process</p>
          <h2 id="how-gram" className="gram-title">Comment ça marche ?</h2>
          <p className="gram-sub">Un process simple en 3 étapes — transparent du début à la fin.</p>
        </div>

        <div className="gram-grid gram-grid-3">
          <div className="gram-card gram-stepCard fade-in">
            <div className="gram-stepTop">
              <span className="gram-stepNum">01</span>
              <span className="gram-stepIcon" aria-hidden="true">📝</span>
            </div>
            <h4 className="gram-cardTitle">Consultation</h4>
            <p className="gram-cardText">Vous expliquez votre besoin, on valide le type de dossier et on vous envoie la checklist.</p>
          </div>

          <div className="gram-card gram-stepCard fade-in" style={{animationDelay:"0.1s"}}>
            <div className="gram-stepTop">
              <span className="gram-stepNum">02</span>
              <span className="gram-stepIcon" aria-hidden="true">🗂️</span>
            </div>
            <h4 className="gram-cardTitle">Préparation</h4>
            <p className="gram-cardText">On prépare/organise le dossier, on vérifie les détails, et on corrige les points faibles.</p>
          </div>

          <div className="gram-card gram-stepCard fade-in" style={{animationDelay:"0.2s"}}>
            <div className="gram-stepTop">
              <span className="gram-stepNum">03</span>
              <span className="gram-stepIcon" aria-hidden="true">📌</span>
            </div>
            <h4 className="gram-cardTitle">Soumission & suivi</h4>
            <p className="gram-cardText">On vous accompagne jusqu’au dépôt (si besoin) et on assure le suivi + relances.</p>
          </div>
        </div>
      </section>
      {/* ADVANTAGES */}
      <section className="container gram-block gram-section fade-in">
        <div className="gram-head">
          <p className="gram-kicker">{t("services.advantages.kicker")}</p>
          <h2 className="gram-title">{t("services.advantages.title")}</h2>
          <p className="gram-sub">{t("services.advantages.sub")}</p>
        </div>

        <div className="gram-grid gram-grid-3">
          {advantages.map((a, idx) => (
            <div
              key={idx}
              className="gram-card gram-card-icon fade-in"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <span className="gram-iconBubble">{a.icon}</span>
              <h4 className="gram-cardTitle">{a.title}</h4>
              <p className="gram-cardText">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container gram-block gram-section text-center fade-in">
        <center>
        <h2 className="gram-title">{t("services.cta.title")}</h2>
        <p className="gram-sub">{t("services.cta.sub")}</p>

        <a
          href={`https://wa.me/${whatsappIntl}`}
          target="_blank"
          rel="noreferrer"
        >
          <button className="btn">
            {t("services.cta.whatsapp")}
          </button>
        </a></center>
      </section>
    </>
  );
};

export default Services;
