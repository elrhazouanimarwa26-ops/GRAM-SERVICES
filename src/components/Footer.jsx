import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logo from "../assets/logo.png";
import "../i18n";
import { FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa";

const Footer = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  return (
    <footer className={`footer ${isRTL ? "rtl" : ""}`}>
      {/* TOP */}
      <div className="footer-top">
        {/* LOGO */}
        <div className="footer-logo-section">
          <div className="footer-logo-text">GRAM SERVICES</div>
          <center>
          <img src={logo} alt="logo" className="logo2" />
          </center>
        </div>

        {/* LINKS & SOCIAL */}
        <div className="footer-center">
          {/* Navigation Links */}
          <div className="footer-links">
            <h4>{t("Navigation")}</h4>
            <ul className="footer-list">
              <li><Link to="/">{t("Accueil")}</Link></li>
              <li><Link to="/about">{t("À propos")}</Link></li>
              <li><Link to="/services">{t("Services")}</Link></li>
              <li><Link to="/countries">{t("Pays")}</Link></li>
              <li><Link to="/contact">{t("Contact")}</Link></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="footer-social">
            <h4>{t("Suivez-nous")}</h4>
            <a href="https://wa.me/212675688815" target="_blank" rel="noopener noreferrer">
              <FaWhatsapp size={24} color="#25D366" />{t("WhatsApp")}
            </a><br />
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram size={24} color="#E1306C" />{t("Instagram")}
            </a><br />
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook size={24} color="#1877F2" />{t("Facebook")}
            </a>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <h4>{t("Contactez-nous")}</h4>
            <ul className="footer-list">
              <li><Link to="tel:0529164001" >📞 {t("Téléphone fixe")}: 05 29 16 40 01</Link></li>
              <li><Link to="tel:0675688815" >📱 {t("Téléphone mobile")}: 06 75 68 88 15</Link></li>
              <li><Link to="mailto:gram.casa.services@gmail.com">📧 gram.casa.services@gmail.com</Link></li>
              <li>🌎<Link to="https://maps.app.goo.gl/26ZLDjTc3EADkZZz7" target="_blank">203,Rue Mustapha El Maani ,Centre Ville </Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        {t("© 2026 GRAM SERVICES. Tous droits réservés.")}
      </div>
    </footer>
  );
};

export default Footer;
