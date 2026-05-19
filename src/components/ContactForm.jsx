import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import "../i18n";

const ContactForm = () => {
  const { t } = useTranslation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
  const { name, value } = e.target;

  // 🚫 Block numbers in name
  if (name === "name" && /[0-9]/.test(value)) {
     alert(`${t("contact.form.titleerrorn")}\n${t("contact.form.name")}`);
    return;
  }

  setForm((prev) => ({ ...prev, [name]: value }));
};

const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  if (!form.name) {
    alert(`${t("contact.form.titleerrorn")}\n${t("contact.form.name")}`);
    return;
  }

  if (!form.email) {
    alert(`${t("contact.form.titlerrore")}\n${t("contact.form.email")}`);
    return;
  }

  alert(t("contact.form.sending"));
  setIsSubmitting(true);

  try {
    const response = await fetch("https://formspree.io/f/mjknoebg", {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (response.ok) {
      alert(t("contact.form.success"));
      setForm({ name: "", email: "", message: "" });
    } else {
      alert("Erreur lors de l'envoi ❌");
    }
  } catch (err) {
    alert("Erreur réseau ❌");
  }

  setIsSubmitting(false);
};



  return (
    <form
      onSubmit={handleSubmit}
      className="contact-form"
      noValidate
     
    >
      {/* NAME */}
      <div className="form-group">
        <input
          id="name"
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder={t("contact.form.name")}
          onInvalid={(e) => {
             e.preventDefault();
              alert(t("contact.form.titlerrorn"));
  }}
  required
        />
      </div>

      {/* EMAIL */}
      <div className="form-group">
        <input
          id="email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder={t("contact.form.email")}
          required
        />
      </div>

      {/* MESSAGE */}
      <div className="form-group">
        
        <textarea
          id="message"
          name="message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          placeholder={t("contact.form.message")}
          required
        />
      </div>
             
      {/* ERROR */}
      {error && <p className="form-error">{error}</p>}

      {/* SUBMIT */}
      <button
        type="submit"
        className="btn btn-primary"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <span className="loader"></span>
        ) : (
          t("contact.form.send")
        )}
      </button>
      
    </form>
  );
};

export default ContactForm;
