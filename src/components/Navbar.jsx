import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import logo from "../assets/logo.png"; // ✅ هنا التصحيح

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isRTL = i18n.language === "ar";
  const activeClass = "active-link";

  useEffect(() => {
    setMenuOpen(false);
  }, [window.location.pathname]);

  return (
    <nav className={`navbar ${isRTL ? "rtl" : ""}`}>
      <div className="navbar-inner">
        <div className="logo">
          <img src={logo} alt="logo"className="logo1" />
          GRAM SERVICES 
        </div>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {["/", "/about", "/services", "/countries", "/contact"].map(
            (path, i) => (
              <NavLink
                key={path}
                to={path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) => (isActive ? activeClass : "")}
              >
                {t(
                  ["Accueil", "À propos", "Services", "Pays", "Contact"][i]
                )}
              </NavLink>
            )
          )}
        </div>

        <div className="navbar-actions">
          <LanguageSwitcher />
          <button
            className="menu-toggle"
            aria-label="Menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
