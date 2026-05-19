import React from "react";
import { useTranslation } from "react-i18next";
import "../i18n";
import ContactForm from "../components/ContactForm";

const Contact = () => {
  const { t } = useTranslation();

  const infos = t("contact.infos.items", { returnObjects: true });

  return (
    <>
      {/* HEADER */}
     

      {/* CONTACT CONTENT */}
      <section className="container gram-block gram-section slide-up"><center>
        <div className="gram-grid gram-grid-2">
          {/* FORM */} 
         
         
          {/* INFOS */}
          <div className=" fade-in"> 
            <h1>{t("contact.hero.title")}</h1>
          <p className="hero-subtitle">
            {t("contact.hero.subtitle")}
          </p>
          <div className="gram-card">
            
            <h2 className="gram-cardTitle"style={{fontSize:'25px'}}>
              {t("contact.infos.title")}
            </h2>
                        <ul>
              {infos.map((info, idx) => (
                <p key={idx}>
                  <strong>{info.label}:</strong> {info.value}
                </p>
              ))}
            </ul>

            <a
              href={`https://wa.me/${t("contact.whatsapp.number")}`}
              target="_blank"
              rel="noreferrer"
            >
              <button className="btn">
                {t("contact.whatsapp.cta")}
              </button>
            </a></div>
            <iframe src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.7979734289563!2d-7.589843684798031!3d33.57311098073367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d8f6f6f5b6b1%3A0x9072f3f4e4e4e4e4!2sGram%20Services!5e0!3m2!1sen!2sma!4v1696356789123!5m2!1sen!2sma'
             width='100%' height='250' style={{border:0, marginTop: '20px',borderRadius: '10px'}} allowFullScreen='' loading='lazy' referrerPolicy='no-referrer-when-downgrade'></iframe>
          </div> 
          <div className="gram-card"style={{alignContent:'center'}}><center>
            <h2 className="gram-title">{t("contact.form.title")}</h2>
            <ContactForm /></center>
          </div>

        </div></center>
      </section>
    </>
  );
};

export default Contact;
