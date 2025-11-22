import React, { useState } from "react";
import "./Workhero.css";

function Workhero() {

  const slides = [
    {
      type: "video",
      src: "/public/Screen Recording 2025-09-27 222706.mp4", // your file
      title: "Artlst",
      tags: ["Landing Page", "Editorial"],
      desc: "Artist Landing page where users can see the editorial writers and the different types of edtiorial sections."
    },
    {
      type: "video",
      src: "/public/Screen Recording 2025-10-26 203213.mp4",
      title: "STYLRA",
      tags: ["E-commerce", "Products"],
      desc: "An Ecommerce web which users can buy their needed products as their wish .designed with a Smoother UI design"
    },
    {
      type: "video",
      src: "/public/Screen Recording 2025-10-31 173014.mp4",
      title: "Voyantra",
      tags: ["Travel Booking", "Agency"],
      desc: "Designed and developed a travel booking Website for users to discover new places and book their trip."
    }
  ];

  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slide = slides[index];

  return (
    <div className="work-wrapper">

      <h1 className="work-title">
        Things <span>I’ve Designed.</span>
      </h1>

      <div className="work-slider">

        {/* LEFT ARROW */}
        <button className="nav-btn left-btn" onClick={prevSlide}>←</button>

        {/* CARD */}
        <div className="work-card">

          {/* TAGS */}
          <div className="work-tags">
            {slide.tags.map((tag, i) => (
              <span key={i}>{tag}</span>
            ))}
          </div>

          {/* VIDEO / IMAGE */}
          {slide.type === "video" ? (
            <video
              src={slide.src}
              className="work-video"
              autoPlay
              muted
              loop
            />
          ) : (
            <img src={slide.src} className="work-img" alt="slide" />
          )}

          {/* TEXT BLOCK */}
          <div className="work-info">
            <h2>{slide.title}</h2>
            <p>{slide.desc}</p>
          </div>
        </div>

        {/* RIGHT ARROW */}
        <button className="nav-btn right-btn" onClick={nextSlide}>→</button>
      </div>

      {/* DOTS */}
      <div className="work-dots">
        {slides.map((_, i) => (
          <span key={i} className={`dot ${i === index ? "active" : ""}`}></span>
        ))}
      </div>

    </div>
  );
}

export default Workhero;
