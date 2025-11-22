import React, { useEffect, useRef, useState } from "react";
import "./Homehero2.css";

import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiMysql,
  SiPython,
  SiDjango,
  SiNextdotjs,
} from "react-icons/si";

function Homehero2() {
  const skills = [
    { name: "React", percent: 90, icon: <SiReact /> },
    { name: "JavaScript", percent: 90, icon: <SiJavascript /> },
    { name: "HTML", percent: 100, icon: <SiHtml5 /> },
    { name: "CSS", percent: 90, icon: <SiCss3 /> },
    { name: "Bootstrap", percent: 95, icon: <SiBootstrap /> },
    { name: "SQL", percent: 100, icon: <SiMysql /> },
    { name: "Python", percent: 85, icon: <SiPython /> },
    { name: "Django", percent: 75, icon: <SiDjango /> },
    { name: "Next.js", percent: 70, icon: <SiNextdotjs /> },
  ];

  const logos = [
    "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_Bélo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg",
  ];

  const sectionRef = useRef(null);

  useEffect(() => {
    const elements = document.querySelectorAll(".fade-skill");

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

  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const observer2 = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setAnimate(true);
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) observer2.observe(sectionRef.current);
  }, []);

  return (
    <>
      <h1 className="service-title fade-skill delay-1">
        Skills <span>I have</span>
      </h1>

      <div className="skills-grid">
        {skills.map((skill, i) => {
          const radius = 42;
          const circumference = 2 * Math.PI * radius;

          return (
            <div
              className={`skill-card fade-skill`}
              key={i}
              style={{
                "--circ": circumference,
                "--offset":
                  circumference - (skill.percent / 100) * circumference,
                animationDelay: `${i * 0.15}s`,
              }}
            >
              <div className="skill-progress">
                <svg className="progress-ring" width="100" height="100">
                  <circle
                    className="progress-ring-bg"
                    cx="50"
                    cy="50"
                    r={radius}
                  />
                  <circle
                    className="progress-ring-fill"
                    cx="50"
                    cy="50"
                    r={radius}
                  />
                </svg>

                <span className="skill-icon">{skill.icon}</span>
              </div>

              <p className="skill-name">{skill.name}</p>
              <p className="skill-percent">{skill.percent}%</p>
            </div>
          );
        })}
      </div>

      <div
        ref={sectionRef}
        className={`client-section mt-5 mb-5 p-5 ${
          animate ? "section-visible" : ""
        }`}
      >
        <div className="marquee">
          <div className={`marquee-content ${animate ? "start" : ""}`}>
            {logos.concat(logos).map((src, i) => (
              <img key={i} src={src} alt="client" className="client-logo" />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Homehero2;
