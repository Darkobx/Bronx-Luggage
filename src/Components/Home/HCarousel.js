import lugD from "../../Images/luggage D.avif.mp4";
import lugB from "../../Images/luggage B.webp";
import lugG from "../../Images/luggage G.avif.mp4";
import lugA from "../../Images/Luggage A.avif.mp4";
import lugC from "../../Images/Luggage C.avif.mp4";
import lugE from "../../Images/Luggage E.avif.mp4";
import lugF from "../../Images/Luggage F.avif.mp4";
import React, { useEffect, useState } from "react";
import "../../CSS/Carousel.css";



const images = [lugB, lugG, lugF, lugE, lugD, lugA, lugC];

export default function HCarousel() {
  return (
    <div className="hcarousel">
      <div className="hcarousel-track">
        {/* ORIGINAL IMAGES */}
        {images.map((image, index) => (
          <div className="hcarousel-item" key={index}>
            <img
              src={image}
              alt={`slide-${index}`}
              className="hcarousel-image"
            />
          </div>
        ))}

        {/* DUPLICATED IMAGES */}
        {images.map((image, index) => (
          <div
            className="hcarousel-item"
            key={`duplicate-${index}`}
          >
            <img
              src={image}
              alt={`duplicate-${index}`}
              className="hcarousel-image"
            />
          </div>
        ))}

      </div>
    </div>
  );
}