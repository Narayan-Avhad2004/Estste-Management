import React, { useState } from "react";
import { useParams } from "react-router-dom";
import propertiesData from "../data/propertiesData";
import Contact from "./Contact";
import "../styles/propertyDetails.css";

function PropertyDetails() {
  const { id } = useParams();
  const property = propertiesData.find(p => p.id === Number(id));

  const [mainImage, setMainImage] = useState(
    property ? property.images[0] : ""
  );

  if (!property) {
    return <h2 style={{ padding: 40 }}>Property not found</h2>;
  }

  return (
    <>
      {/* PROPERTY DETAILS */}
      <section className="property-details-section">
        <div className="property-details-container">

          {/* LEFT – IMAGE GALLERY */}
          <div className="property-images">
            <img className="main-image" src={mainImage} alt={property.title} />

            <div className="thumbnail-row">
              {property.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt="thumbnail"
                  className={mainImage === img ? "active" : ""}
                  onClick={() => setMainImage(img)}
                />
              ))}
            </div>
          </div>

          {/* RIGHT – PROPERTY INFO */}
          <div className="property-info">
            <h1>{property.title}</h1>
            <p className="location">{property.location}</p>
            <p className="price">{property.price}</p>

            <p className="description">
              {property.description}
            </p>

            <ul className="features">
              <li>✔ 4 Bedrooms</li>
              <li>✔ Modular Kitchen</li>
              <li>✔ Covered Parking</li>
              <li>✔ 24×7 Security</li>
            </ul>
          </div>

        </div>
      </section>

      {/* SPACE BETWEEN DETAILS & CONTACT */}
      <div className="details-form-gap"></div>

      {/* CONTACT FORM */}
      <Contact />
    </>
  );
}

export default PropertyDetails;
