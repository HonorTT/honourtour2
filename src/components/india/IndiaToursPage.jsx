

"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import IndiaTourListing from "./IndiaTourListing";
import IndiaTourZones from "./IndiaTourZones";
import IndiaTourExplore from "./IndiaTourExplore";
import IndiaTourBottom from "./IndiaTourBottom";
import { GoogleRatingChip } from "@/components/common/GoogleReviewsBand";

export default function IndiaToursPage({ catalog = [], content = {} }) {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="india-page">
      {/* =========================
          INTRO SECTION
      ========================== */}
      <section className="india-intro">
        <div className="india-container india-intro-grid">
          
          {/* LEFT CONTENT */}
          <div className="india-intro-content">
            <div className="india-breadcrumb">
              Home <span>›</span> India Tour Packages
            </div>

            <h1>India Tour Packages</h1>

            <p>
              The ancient spark of the spiritual land, with ethnic evolutionary
              life, completely different from anywhere on the globe, is the
              land where your soul awaits to transcend!
            </p>

            {showMore && (
              <p className="india-extra-text">
                Discover unforgettable India holidays covering mountains,
                beaches, heritage cities, wildlife destinations and spiritual
                experiences. Choose from family tours, group holidays,
                honeymoon packages and customized travel experiences across
                India.
              </p>
            )}

            <button
              type="button"
              className="india-read-more"
              onClick={() => setShowMore(!showMore)}
            >
              {showMore ? "Read Less" : "Read More"}

              <ChevronDown
                size={14}
                className={showMore ? "rotate-chevron" : ""}
              />
            </button>

            {/* RATING: the real Google rating */}
            <GoogleRatingChip google={content.google} className="india-rating mt-3 text-[#0F172A]" />
          </div>
        </div>
      </section>

      {/* =========================
          CATEGORY + PACKAGES
      ========================== */}
      <section className="india-tabs-section">
        <div className="india-container">

          {/* =========================
              FILTER + TOUR CARDS
          ========================== */}
          <IndiaTourListing catalog={catalog} />



        </div>
      </section>

       <IndiaTourZones zones={content.zones} />

       <IndiaTourExplore
         cityTiles={content.cityTiles}
         seasonTiles={content.seasonTiles}
         interests={content.interests}
         durations={content.durations}
         blogs={content.blogs}
       />

       <IndiaTourBottom google={content.google} faqs={content.faqs} />
    </div>
  );
}