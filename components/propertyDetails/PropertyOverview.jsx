import React from "react";

// Helper function to format price in Indian currency format
function formatPrice(price) {
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(2)} Cr.`;
  } else if (price >= 100000) {
    return `₹${(price / 100000).toFixed(2)} Lacs.`;
  }
  return `₹${price.toLocaleString("en-IN")}`;
}

export default function PropertyOverview({ property }) {
  const details = [
    property.id && { icon: "icon-HouseLine", label: "ID:", value: property.id },
    property.beds && { icon: "icon-Bed-2", label: "Bedrooms:", value: `${property.beds} Rooms` },
    property.baths && { icon: "icon-Bathtub", label: "Bathrooms:", value: `${property.baths} Rooms` },
    property.categories?.[0] && { icon: "icon-SlidersHorizontal", label: "Type:", value: property.categories[0] },
    property.sqYards && { icon: "icon-Crop", label: "Square Yards:", value: `${property.sqYards} sq.yd` },
    property.area && { icon: "icon-Crop", label: "Area:", value: property.area },
    property.parking && { icon: "icon-Garage-1", label: "Parking:", value: property.parking },
  ].filter(Boolean);

  return (
    <>
      <div className="heading flex justify-between">
        <div className="title text-5 fw-6 text-color-heading">
          {property.title}
        </div>
        <div className="price text-5 fw-6 text-color-heading">
          {typeof property.price === "string" && property.price.toLowerCase().includes("request")
            ? property.price
            : formatPrice(property.price)
          }
        </div>
      </div>
      <div className="info flex justify-between">
        <div className="feature">
          <p className="location text-1 flex items-center gap-10">
            <i className="icon-location" />
            {property.location}
          </p>
          <ul className="meta-list flex">
            {property.beds && (
              <li className="text-1 flex">
                <span>{property.beds}</span>Bed
              </li>
            )}
            {property.baths && (
              <li className="text-1 flex">
                <span>{property.baths}</span>Bath
              </li>
            )}
            {property.area ? (
              <li className="text-1 flex">
                <span>{property.area}</span>Area
              </li>
            ) : property.sqYards ? (
              <li className="text-1 flex">
                <span>{property.sqYards}</span>Sq.Yd.
              </li>
            ) : null}
          </ul>
        </div>
      </div>
      <div className="info-detail" style={{ display: "flex", flexWrap: "wrap", gap: "16px 20px" }}>
        {details.map((item, i) => (
          <div className="box-icon" key={i}>
            <div className="icons">
              <i className={item.icon} />
            </div>
            <div className="content">
              <div className="text-4 text-color-default">{item.label}</div>
              <div className="text-1 text-color-heading">{item.value}</div>
            </div>
          </div>
        ))}
      </div>
      <a href="https://wa.me/+9109873244244" className="tf-btn bg-color-primary pd-21 fw-6">
        Ask a question
      </a>
    </>
  );
}
