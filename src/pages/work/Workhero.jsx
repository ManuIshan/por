import React, { useState } from "react";
import "./Workhero.css";

function Workhero() {

  const slides = [
    {
      type: "image",
      src: "/public/Screenshot 2025-09-27 222854.png",
      title: "Artlst",
      tags: ["Landing Page", "Editorial"],
      desc: "Artist Landing page where users can see editorial writers and different editorial sections."
    },
      {
      type: "image",
      src: "/public/Screenshot 2025-09-27 222914.png",
      title: "Artlst",
      tags: ["Landing Page", "Editorial"],
      desc: "Artist Landing page where users can see editorial writers and different editorial sections."
    },
    {
      type: "image",
      src: "/public/Screenshot 2025-10-26 210506.png",
      title: "STYLRA",
      tags: ["E-commerce", "Products"],
      desc: "An Ecommerce web where users can buy their products, designed with a smooth UI."
    },
    {
      type: "image",
      src: "public/Screenshot 2025-10-26 210648.png",
      title: "STYLRA",
      tags: ["E-commerce", "Products"],
      desc: "An Ecommerce web where users can buy their products, designed with a smooth UI."
    },
  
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

        <button className="nav-btn left-btn" onClick={prevSlide}>←</button>

        <div className="work-card">

          <div className="work-tags">
            {slide.tags.map((tag, i) => (
              <span key={i}>{tag}</span>
            ))}
          </div>

          {/* IMAGE ONLY */}
          <img src={slide.src} className="work-img" alt="slide" />

          <div className="work-info">
            <h2>{slide.title}</h2>
            <p>{slide.desc}</p>
          </div>
        </div>

        <button className="nav-btn right-btn" onClick={nextSlide}>→</button>
      </div>

      <div className="work-dots">
        {slides.map((_, i) => (
          <span key={i} className={`dot ${i === index ? "active" : ""}`}></span>
        ))}
      </div>

    </div>
  );
}

export default Workhero;
