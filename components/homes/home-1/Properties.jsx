"use client";
import Link from "next/link";
import Image from "next/image";
import SplitTextAnimation from "@/components/common/SplitTextAnimation";
import { properties, commercials, penthouses } from "@/data/properties";

// Mix: apartment, commercial, penthouse
const featuredListings = [properties[0], commercials[0], penthouses[0]];
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
export default function Properties() {
  return (
    <section id="properties" className="section-listing tf-spacing-1">
      <div className="tf-container">
        <div className="row">
          <div className="col-12">
            <div className="heading-section text-center ">
              <h2 className="title split-text effect-right">
                <SplitTextAnimation text="Latest Premium Listing" />
              </h2>
              <p className="text-1 split-text split-lines-transform">
                Thousands of luxury home enthusiasts just like you visit our
                website.
              </p>
            </div>
            <div
              dir="ltr"
              className="swiper style-pagination tf-sw-mobile-1 sw-swiper-767"
              data-screen={767}
              data-preview={1}
              data-space={15}
            >
              <div className="swiper-wrapper tf-layout-mobile-md md-col-2  lg-col-3" style={{ alignItems: "stretch" }}>
                {featuredListings.map((property, i) => (
                  <div key={i} className="swiper-slide" style={{ height: "auto" }}>
                    <div className="box-house hover-img" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                      <div className="image-wrap" style={{ maxHeight: 280, overflow: "hidden" }}>
                        <Link href={`/property-detail-v1/${property.id}`}>
                          <Image
                            className="lazyload"
                            alt=""
                            src={property.imageSrc}
                            width={600}
                            height={401}
                            style={{ objectFit: "cover", minHeight: 280, maxHeight: 280, width: "100%" }}
                          />
                        </Link>
                        <ul className="box-tag flex gap-8 ">
                          <li className="flat-tag text-4 bg-main fw-6 text_white">
                            {property.categories?.includes("Commercial") ? "Commercial" : property.categories?.includes("Penthouse") ? "Penthouse" : "Featured"}
                          </li>
                          <li className="flat-tag text-4 bg-3 fw-6 text_white">
                            For Sale
                          </li>
                        </ul>
                        <div className="list-btn flex gap-8 ">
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
                      <div className="content" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                        <h5 className="title">
                          <Link href={`/property-detail-v1/${property.id}`}>
                            {property.title}
                          </Link>
                        </h5>
                        <p className="location text-1 line-clamp-1 ">
                          <i className="icon-location" /> {property.location}
                        </p>
                        <ul className="meta-list flex">
                          {property.beds ? (
                            <>
                              <li className="text-1 flex">
                                <span>{property.beds}</span>Beds
                              </li>
                              <li className="text-1 flex">
                                <span>{property.baths}</span>Baths
                              </li>
                              <li className="text-1 flex">
                                <span>{property.sqYards || property.sqft}</span>{property.sqYards ? "Sq.Yd." : "Sqft"}
                              </li>
                            </>
                          ) : (
                            <li className="text-1 flex">
                              <span>{property.area}</span>Area
                            </li>
                          )}
                        </ul>
                        <div className="bot flex justify-between items-center" style={{ marginTop: "auto" }}>
                          <h5 className="price">
                            ₹{property.price}
                          </h5>
                          <div className="wrap-btn flex">
                            <a
                              href="#"
                              className="compare flex gap-8 items-center text-1"
                            >
                              <i className="icon-compare" />
                              Compare
                            </a>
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
                  </div>
                ))}
              </div>
              <div className="sw-pagination sw-pagination-mb-1 text-center d-lg-none d-block" />
            </div>
            <Swiper
              dir="ltr"
              className="swiper style-pagination tf-sw-mobile-1 sw-swiper-767"
              modules={[Pagination]}
              pagination={{
                clickable: true,
                el: ".spd446",
              }}
              spaceBetween={15}
            >
              {featuredListings.map((property, i) => (
                <SwiperSlide key={i} className="swiper-slide">
                  <div className="box-house hover-img ">
                    <div className="image-wrap" style={{ maxHeight: 280, overflow: "hidden" }}>
                      <Link href={`/property-detail-v1/${property.id}`}>
                        <Image
                          className="lazyload"
                          alt=""
                          src={property.imageSrc}
                          width={600}
                          height={401}
                          style={{ objectFit: "cover", minHeight: 280, maxHeight: 280, width: "100%" }}
                        />
                      </Link>
                      <ul className="box-tag flex gap-8 ">
                        <li className="flat-tag text-4 bg-main fw-6 text_white">
                          {property.categories?.includes("Commercial") ? "Commercial" : property.categories?.includes("Penthouse") ? "Penthouse" : "Featured"}
                        </li>
                        <li className="flat-tag text-4 bg-3 fw-6 text_white">
                          For Sale
                        </li>
                      </ul>
                      <div className="list-btn flex gap-8 ">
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
                      <p className="location text-1 line-clamp-1 ">
                        <i className="icon-location" /> {property.location}
                      </p>
                      <ul className="meta-list flex">
                        {property.beds ? (
                          <>
                            <li className="text-1 flex">
                              <span>{property.beds}</span>Beds
                            </li>
                            <li className="text-1 flex">
                              <span>{property.baths}</span>Baths
                            </li>
                            <li className="text-1 flex">
                              <span>{property.sqYards || property.sqft}</span>{property.sqYards ? "Sq.Yd." : "Sqft"}
                            </li>
                          </>
                        ) : (
                          <li className="text-1 flex">
                            <span>{property.area}</span>Area
                          </li>
                        )}
                      </ul>
                      <div className="bot flex justify-between items-center">
                        <h5 className="price">
                          ₹{property.price}
                        </h5>
                        <div className="wrap-btn flex">
                          <a
                            href="#"
                            className="compare flex gap-8 items-center text-1"
                          >
                            <i className="icon-compare" />
                            Compare
                          </a>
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
                </SwiperSlide>
              ))}

              <div className="sw-pagination sw-pagination-mb-1 text-center d-lg-none d-block spd446" />
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
