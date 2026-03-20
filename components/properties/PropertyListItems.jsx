import { properties } from "@/data/properties";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function PropertyListItems({ properties: propsList, showItems }) {
  const items = propsList || properties;
  const displayed = showItems ? items.slice(0, showItems) : items;

  return (
    <>
      {displayed.map((property) => (
        <div key={property.id} className="box-house style-list hover-img">
          <div className="image-wrap">
            <Link href={`/property-detail-v1/${property.id}`}>
              <Image
                className="lazyload"
                alt={property.title}
                src={property.imageSrc}
                width={600}
                height={401}
              />
            </Link>
            <ul className="box-tag flex gap-8">
              {property.isNew && (
                <li className="flat-tag text-4 fw-6 text_white" style={{ background: "#28a745" }}>
                  New
                </li>
              )}
              <li className="flat-tag text-4 bg-main fw-6 text_white">
                Featured
              </li>
              <li className="flat-tag text-4 bg-3 fw-6 text_white">For Sale</li>
            </ul>
            <div className="list-btn flex gap-8">
              <a href="#" className="btn-icon save hover-tooltip">
                <i className="icon-save" />
                <span className="tooltip">Add Favorite</span>
              </a>
              <a href="#" className="btn-icon find hover-tooltip">
                <i className="icon-find-plus" />
                <span className="tooltip">Quick View</span>
              </a>
            </div>
          </div>
          <div className="content">
            <h5 className="title">
              <Link href={`/property-detail-v1/${property.id}`}>
                {property.title}
              </Link>
            </h5>
            <p className="location text-1 flex items-center gap-6">
              <i className="icon-location" /> {property.location}
            </p>
            <ul className="meta-list flex">
              <li className="text-1 flex">
                <span>{property.beds}</span>Beds
              </li>
              <li className="text-1 flex">
                <span>{property.baths}</span>Baths
              </li>
              <li className="text-1 flex">
                <span>{property.sqYards || property.sqft}</span>{property.sqYards ? "Sq.Yd." : "Sqft"}
              </li>
            </ul>
            <div className="bot flex justify-between items-center">
              <h5 className="price">{String(property.price).toLowerCase().includes("request") ? property.price : `₹${property.price}`}</h5>
              <div className="wrap-btn flex">
                <Link
                  href={`/property-detail-v1/${property.id}`}
                  className="tf-btn style-border pd-4"
                >
                  Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
