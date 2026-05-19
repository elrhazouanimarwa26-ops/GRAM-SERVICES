import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Formulaire = () => {
  const { t } = useTranslation();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const countryParam = params.get("country");
  const serviceParam = params.get("service");

  // الدولة والخدمة هنا، فقط للعرض، غير قابلة للتغيير
  const [country] = useState(countryParam || "");
  const [service] = useState(serviceParam || "");
  const [otherCountry, setOtherCountry] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [cin, setCIN] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const finalCountry = country === "other" ? otherCountry : country;

    const formData = {
      country: finalCountry,
      service,
      firstName,
      lastName,
      cin,
      age,
      email,
      phone
    };

    const formspreeURL = "https://formspree.io/f/mjknoebg";

    try {
      const res = await fetch(formspreeURL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        alert(t("form.alert.success"));
        
        setFirstName(""); setLastName(""); setCIN(""); setAge(""); setEmail(""); setPhone(""); setOtherCountry("");
      } else {
        alert(t("form.alert.error"));
      }
    } catch (error) {
      console.error(error);
      alert(t("form.alert.error"));
    }
  };

  return (
    <section className="container gram-section">
        <center>
      <h2 className="gram-title">{t("form.title")}</h2>
      <p className="gram-sub">{t("form.sub")}</p>
        </center>
      <form className="gram-form" onSubmit={handleSubmit}>

        {/* SHOW SERVICE */}
        <div className="form-group">
          <label>{t("form.service.label")}</label>
          <input type="text" value={service} readOnly className="readonly-input" />
        </div>

        {/* SHOW COUNTRY */}
        <div className="form-group">
          <label>{t("form.country.label")}</label>
          {country === "other" ? (
            <input
              type="text"
              placeholder={t("form.otherCountry.placeholder")}
              value={otherCountry}
              onChange={e => setOtherCountry(e.target.value)}
              required
            />
          ) : (
            <input type="text" value={country} readOnly className="readonly-input" />
          )}
        </div>

        {/* USER DETAILS */}
        <div className="form-group">
          <label>{t("form.firstName")}</label>
          <input type="text" pattern="[a-zA-Z\s]+" title={t("form.alert.firstName")} value={firstName} onChange={e => setFirstName(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>{t("form.lastName")}</label>
          <input type="text" pattern="[a-zA-Z\s]+" title={t("form.alert.lastName")} value={lastName} onChange={e => setLastName(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>{t("form.cin")}</label>
          <input type="text" value={cin} onChange={e => setCIN(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>{t("form.age")}</label>
          <input type="number" value={age} onChange={e => setAge(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>{t("form.email")}</label>
          <input type="email" value={email} title={t("form.alert.invalidEmail")} onChange={e => setEmail(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>{t("form.phone")}</label>
          <input type="tel" pattern="0\d{9}" title={t("form.alert.tel")} value={phone} onChange={e => setPhone(e.target.value)} required />
        </div>

        <button type="submit" className="gram-btn">{t("form.submit")}</button>
      </form>
    </section>
  );
};

export default Formulaire;
