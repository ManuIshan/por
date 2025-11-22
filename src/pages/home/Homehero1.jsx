import React, { useEffect } from "react";
import "./Homehero1.css";

function Homehero1() {

  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 } 
    );

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <div className="about-container">

      <div className="info-card fade-in">
        <h1 className="info-title">
          About <span>Me</span>
        </h1>

        <p className="info-text">
          I’m Manu Ishan, a Full-Stack Developer who builds modern, intelligent,
          and scalable digital products. I focus on clean UI, smooth interactions,
          frontend using React, Next.js and strong backend engineering using Python and Django.
        </p>
      </div>

      <div className="info-card fade-in">
        <h2 className="info-subtitle">Education</h2>

        <div className="info-block">
          <h3>Bachelor of Computer Application</h3>
          <span>University Of Calicut • 2022 – 2025</span>
          <p>LBS MODEL DEGREE college, Parappanangadi.</p>
        </div>

        <div className="info-block">
          <h3>Higher Secondary (Computer Science)</h3>
          <span>SNMHSS Parappanangadi • 2021 – 2022</span>
        </div>
      </div>

      <div className="info-card fade-in">
        <h2 className="info-subtitle">Experience</h2>

        <div className="info-block">
          <h3>Python Full-Stack Developer Intern</h3>
          <span>2025 May – Present</span>

          <p>
            Building advanced and scalable full-stack systems using React,
            Next.js and Django. Working on clean architecture, component 
            reusability, API design, authentication, performance optimization,
            server logic, deployment pipelines, and creating seamless modern UI experiences.
          </p>
        </div>
      </div>

    </div>
  );
}

export default Homehero1;
