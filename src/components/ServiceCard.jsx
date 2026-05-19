import React from "react";
import "./i18n";


const ServiceCard = ({ title, description }) => {
  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default ServiceCard;
