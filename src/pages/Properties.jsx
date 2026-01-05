import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/properties.css";
import propertiesData from "../data/propertiesData";

function Properties() {
  const navigate = useNavigate();

  return (
    <div className="properties-page">
      <h2 className="page-title">Available Properties</h2>

      <div className="properties-grid">
        {propertiesData.map((property) => (
          <div
            key={property.id}
            className="property-card"
            onClick={() => navigate(`/properties/${property.id}`)}
          >
            <img src={property.images[0]} alt={property.title} />
            <div className="property-info">
              <h3>{property.title}</h3>
              <p>{property.location}</p>
              <span>{property.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Properties;
