import React, { useEffect, useRef } from "react";
import "./Down.css";

function Down() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
  }, []);

  return (
    <div className="down-wrapper" ref={sectionRef}>
      <div className="down-card">

        <h1 className="down-title">
          Your story, <span>well designed.</span>
        </h1>

        <p className="down-sub">
          Every brand has a story worth telling — let’s design yours with
          intention and style.
        </p>

        <div className="down-buttons">
          <button className="collab-btn">Let’s Collaborate</button>

          <a
            href="/public/manu_ishan_front.cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            className="cv-btn"
          >
            Download CV
          </a>
        </div>

      </div>
    </div>
  );
}

export default Down;
