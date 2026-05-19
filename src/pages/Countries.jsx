import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import "../i18n";

const Countries = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [openCountry, setOpenCountry] = useState(null);

  const countries = [
    { name: t("countries.es"), code: t("countries.es"), flag: "https://flagcdn.com/w40/es.png" },
    { name: t("countries.fr"), code: t("countries.fr"), flag: "https://flagcdn.com/w40/fr.png" },
    { name: t("countries.it"), code:  t("countries.it"), flag: "https://flagcdn.com/w40/it.png" },
    { name: t("countries.be"), code: t("countries.be"), flag: "https://flagcdn.com/w40/be.png" },
    { name: t("countries.nl"), code: t("countries.nl"), flag: "https://flagcdn.com/w40/nl.png" },
    { name: t("countries.ch"), code: t("countries.ch"), flag: "https://flagcdn.com/w40/ch.png" },
    { name: t("countries.de"), code: t("countries.de"), flag: "https://flagcdn.com/w40/de.png" },
    { name: t("countries.se"), code: t("countries.se"), flag: "https://flagcdn.com/w40/se.png" },
    { name: t("countries.gb"), code: t("countries.gb"), flag: "https://flagcdn.com/w40/gb.png" },
    { name: t("countries.dk"), code: t("countries.dk"), flag: "https://flagcdn.com/w40/dk.png" },
    { name: t("countries.no"), code: t("countries.no"), flag: "https://flagcdn.com/w40/no.png" },
    { name: t("countries.at"), code: t("countries.at"), flag: "https://flagcdn.com/w40/at.png" },
    { name: t("countries.pt"), code: t("countries.pt"), flag: "https://flagcdn.com/w40/pt.png" },
    { name: t("countries.ca"), code: t("countries.ca"), flag: "https://flagcdn.com/w40/ca.png" },
    { name: t("countries.us"), code: t("countries.us"), flag: "https://flagcdn.com/w40/us.png" },
    { name: t("countries.cn"), code: t("countries.cn"), flag: "https://flagcdn.com/w40/cn.png" },
    { name: t("countries.th"), code: t("countries.th"), flag: "https://flagcdn.com/w40/th.png" },
    { name: t("countries.jp"), code: t("countries.jp"), flag: "https://flagcdn.com/w40/jp.png" },
    { name: t("countries.kr"), code: t("countries.kr"), flag: "https://flagcdn.com/w40/kr.png" },
    { name: t("countries.hu"), code: t("countries.hu"), flag: "https://flagcdn.com/w40/hu.png" },
    { name: t("countries.hr"), code: t("countries.hr"), flag: "https://flagcdn.com/w40/hr.png" },
    { name: t("countries.fi"), code: t("countries.fi"), flag: "https://flagcdn.com/w40/fi.png" },
    { name: t("countries.ru"), code: t("countries.ru"), flag: "https://flagcdn.com/w40/ru.png" },
    { name: t("countries.pl"), code: t("countries.pl"), flag: "https://flagcdn.com/w40/pl.png" }
  ];

  const services = [
    { id: t("services1.visa"), label: t("services1.visa") },
    { id: t("services1.traduction"), label: t("services1.traduction") },
    { id: t("services1.administratif"), label: t("services1.administratif") }
  ];

  const toggleCountry = (code) => {
    setOpenCountry(openCountry === code ? null : code);
  };

  const goToForm = (country, service) => {
    navigate(`/formulaire?country=${country}&service=${service}`);
  };

  return (
    <section className="container gram-block gram-section slide-up">
      {/* TEXTE DU HAUT (INCHANGÉ) */}
      <div className="gram-head">
        <p className="gram-kicker">{t("countries.kicker")}</p>
        <h2 className="gram-title">{t("countries.title")}</h2>
        <p className="gram-sub">{t("countries.sub")}</p>
      </div>

      <div className="hero">

        {/* PAYS EN 2 COLONNES */}
       
          {countries.map((country) => (
            <div key={country.code} className="gram-country-card">
              <div
                className="gram-country-header"
                onClick={() => toggleCountry(country.code)}
              >
                <div className="gram-country-info">
                  <img src={country.flag} alt={country.name} className="gram-flag" />
                  <span className="gram-country-name">{country.name}</span>
                </div>

                <span className="gram-arrow">
                  {openCountry === country.code ? "▲" : "▼"}
                </span>
              </div>

              {openCountry === country.code && (
                <div className="gram-services">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      className="gram-service-btn"
                      onClick={() => goToForm(country.code, service.id)}
                    >
                      {service.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>


        {/* AUTRE PAYS CENTRÉ */}
        <div className="gram-other-wrapper">
          <div className="gram-country-card gram-country-other">
            <div
              className="gram-country-header"
              onClick={() => toggleCountry("other")}
            >
              <div className="gram-country-info">
                <span className="gram-flag">🌍</span>
                <span className="gram-country-name">{t("countries.other")}</span>
              </div>

              <span className="gram-arrow">
                {openCountry === "other" ? "▲" : "▼"}
              </span>
            </div>

            {openCountry === "other" && (
              <div className="gram-services">
                {services.map((service) => (
                  <button
                    key={service.id}
                    className="gram-service-btn"
                    onClick={() => goToForm("other", service.id)}
                  >
                    {service.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
    </section>
  );
};

export default Countries;
