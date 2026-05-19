import React from "react";
import heroImg from "../assets/hero.png";
import visaImg from "../assets/visa.png";
import translateImg from "../assets/translation.png";
import adminImg from "../assets/admin.png";
import { useTranslation } from "react-i18next";
import "../i18n";

const whatsappIntl = "212675688815";

const Home = () => {
  const { t } = useTranslation();
   const steps = t("services.process.steps", { returnObjects: true });
  const reasons = t("home.why.cards", { returnObjects: true });
  const services = t("home.services.cards", { returnObjects: true });
  const testimonials = t("home.testimonials.cards", { returnObjects: true });
  const faqs = t("home.faq.items", { returnObjects: true });
  const countries = t("home.countries.list", { returnObjects: true });
  const highlights = t("home.hero.highlights", { returnObjects: true });

  return (
    <>
      {/* HERO */}
      <section className="container1 hero fade-in">
        <div className="hero-content">
          <h1>{t("home.hero.title")}</h1>

          <p className="hero-subtitle">
            {t("home.hero.subtitle")}
          </p>

          <ul className="hero-highlights">
            {highlights.map((item, idx) => (
              <li key={idx}>✅ {item}</li>
            ))}
          </ul>

          <div className="hero-buttons">
            <a href="/contact">
              <button>{t("home.hero.contact")}</button>
            </a>
            <a href="/services">
              <button className="secondary-btn">
                {t("home.hero.services")}
              </button>
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src={heroImg}
            alt="GRAM SERVICES Casablanca"
            className="float-animation"
          />
        </div>
      </section>

      {/* WHY US */}
      <section className="container gram-block gram-section slide-up">
        <div className="gram-head">
          <p className="gram-kicker">{t("home.why.kicker")}</p>
          <h2 className="gram-title">{t("home.why.title")}</h2>
          <p className="gram-sub">{t("home.why.sub")}</p>
        </div>

        <div className="gram-grid gram-grid-2">
          {reasons.map((r, idx) => (
            <div
              key={idx}
              className="gram-card gram-card-icon fade-in"
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              <span className="gram-iconBubble">{r.icon}</span>
              <div>
                <h4 className="gram-cardTitle">{r.title}</h4>
                <p className="gram-cardText">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="gram-note">
          <span className="gram-noteBadge">Info</span>
          <p>{t("home.why.note")}</p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="container gram-block gram-section fade-in">
        <div className="gram-head">
          <p className="gram-kicker">{t("home.services.kicker")}</p>
          <h2 className="gram-title">{t("home.services.title")}</h2>
          <p className="gram-sub">{t("home.services.sub")}</p>
        </div>

        <div className="gram-grid gram-grid-3">
          {services.map((s, idx) => (
            <article
              key={idx}
              className="gram-card gram-serviceCard fade-in"
              style={{ animationDelay: `${idx * 0.12}s` }}
            >
              <div className="gram-serviceMedia">
                <img
                  src={idx === 0 ? visaImg : idx === 1 ? translateImg : adminImg}
                  alt={s.title}
                  loading="lazy"
                />
              </div>

              <div className="gram-serviceBody">
                <h3 className="gram-serviceTitle">{s.title}</h3>
                <p className="gram-serviceDesc">{s.desc}</p>

                <ul className="gram-list">
                  {s.sub.map((item, i) => (
                    <li key={i}>
                      <span className="gram-bullet">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                 
              </div>
              
              
              <center>
              <div className="card-actions">
               <a href="/services">
               <button className="secondary-btn1">
                         {t("home.hero.services1")}
               </button>
  </a>
</div>
</center>
            </article>
          ))}
        </div>
      </section>


      {/* COMMENT ÇA MARCHE */}
      <section className="container gram-block gram-section fade-in">
        <div className="gram-head">
          <p className="gram-kicker">{t("services.process.kicker")}</p>
          <h2 className="gram-title">{t("services.process.title")}</h2>
          <p className="gram-sub">{t("services.process.sub")}</p>
        </div>
        <center>
        <div className="gram-grid gram-grid-3">
          {steps.map((step, idx) => (
            <div key={idx} className="gram-card   gram-stepCard fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="gram-stepIndex  gram-card1"  >{idx + 1}</div>
              <div>
                <h3 className="gram-stepTitle ">{step.title}</h3>
                <p className="gram-stepDesc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div></center>
      </section>

      {/* FAQ */}
      <section className="container gram-block gram-section slide-up">
        <center>
        <div className="gram-head">
          <p className="gram-kicker">{t("home.faq.kicker")}</p>
          <h2 className="gram-title">{t("home.faq.title")}</h2>
          <p className="gram-sub">{t("home.faq.sub")}</p> 
        </div>
        

        <div className="gram-faq">
          {faqs.map((f, idx) => (
            <details key={idx} className="gram-faqItem" open={idx === 0}>
              <summary className="gram-faqQ">{f.q}</summary>
              <p className="gram-faqA">{f.a}</p>
            </details>
          ))}
        </div>
        </center>
      </section>

      {/* COUNTRIES */}
      <section className="container gram-block gram-section slide-up">
        <div className="gram-head">
          <p className="gram-kicker">{t("home.countries.kicker")}</p>
          <h2 className="gram-title">{t("home.countries.title")}</h2>
          <p className="gram-sub">{t("home.countries.sub")}</p>
        </div>

        <div className="gram-chips">
          {countries.map((c, idx) => (
            <span key={idx} className="gram-chip"> <a href="/Countries">{c}</a></span>
          ))}
          <span className="gram-chip gram-chip-muted">
           <a href="/Countries">{t("home.countries.more")}</a>
          </span>
        </div>
      </section>

      {/* CTA */}
      <section className="container gram-block gram-section text-center fade-in">
       <center>
        <h2 className="gram-title">{t("home.cta.title")}</h2>
        <p className="gram-sub">{t("home.cta.sub")}</p>

        <a
          href={`https://wa.me/${whatsappIntl}`}
          target="_blank"
          rel="noreferrer"
        >
          <button className="btn">
            {t("home.cta.whatsapp")}
          </button>
        </a>
        </center>
      </section>
    </>
  );
};

export default Home;
