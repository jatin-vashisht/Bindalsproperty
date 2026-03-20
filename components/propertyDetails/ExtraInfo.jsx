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

export default function ExtraInfo({ property }) {
  return (
    <>
      <div className="wg-title text-11 fw-6 text-color-heading">
        Property Details
      </div>
      <div className="content">
        <p className="description text-1">
          {property.description ||
<<<<<<< Updated upstream
            `${property.title}, developed by Bindals Property Hub, offers ready-to-move-in ${property.beds} BHK apartments. Price: ${formatPrice(property.price)}.`}
=======
            `${property.title}, developed by Bindals Property Hub.${
              property.beds ? ` Ready-to-move-in ${property.beds} BHK.` : ""
            }${
              typeof property.price === "string" && property.price.toLowerCase().includes("request")
                ? ""
                : ` Price: ${formatPrice(property.price)}.`
            }`}
>>>>>>> Stashed changes
        </p>
        <a href="#" className="tf-btn-link style-hover-rotate">
        </a>
      </div>
      <div className="box">
        {(() => {
          const allItems = [
            { label: "Booking amount", value: property.bookingAmount || "5-10 Lakh" },
            { label: "Possession", value: property.possession || "Ready to move in" },
            { label: "Rera number", value: property.reraNumber || "Not applicable" },
            property.beds ? { label: "Bedrooms", value: property.beds } : null,
            property.baths ? { label: "Bathrooms", value: property.baths } : null,
            property.categories?.[0] ? { label: "Type", value: property.categories[0] } : null,
            property.sqYards
              ? { label: "Area", value: `${property.sqYards} Sq. Yd.` }
              : property.area
              ? { label: "Area", value: property.area }
              : property.sqft
              ? { label: "Area", value: `${property.sqft} SqFt` }
              : null,
            { label: "Status", value: property.status || "For sale" },
            property.parking ? { label: "Parking", value: property.parking } : null,
          ].filter(Boolean);

          const mid = Math.ceil(allItems.length / 2);
          const col1 = allItems.slice(0, mid);
          const col2 = allItems.slice(mid);

          return (
            <>
              <ul>
                {col1.map((item, i) => (
                  <li className="flex" key={i}>
                    <p className="fw-6">{item.label}</p>
                    <p>{item.value}</p>
                  </li>
                ))}
              </ul>
              <ul>
                {col2.map((item, i) => (
                  <li className="flex" key={i}>
                    <p className="fw-6">{item.label}</p>
                    <p>{item.value}</p>
                  </li>
                ))}
              </ul>
            </>
          );
        })()}
      </div>
    </>
  );
}
