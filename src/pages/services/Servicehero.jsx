import React, { useEffect, useRef, useState } from "react";
import "./Servicehero.css";
import { FiPenTool, FiCode, FiDatabase, FiLayers } from "react-icons/fi";

function Servicehero() {
  const cards = [
    {
      number: "01",
      title: "Website Design",
      icon: <FiPenTool size={26} color="#8eaadf" />,
      desc: `I design modern, minimal websites that feel clean, balanced and easy to navigate. 
      Every design focuses on clear hierarchy, beautiful spacing, typography harmony and visual storytelling. 
      The goal is simple: a design that feels effortless yet memorable.`,
    },
    {
      number: "02",
      title: "Frontend Development",
      icon: <FiCode size={26} color="#8eaadf" />,
      desc: `I build responsive, fast and component-driven UIs using React and Next.js. 
      Animations, reusable components, pixel-perfect layouts, SEO, performance and accessibility are always part of the process. 
      The result is a UI that feels smooth and modern.`,
    },
    {
      number: "03",
      title: "Backend Development",
      icon: <FiDatabase size={26} color="#8eaadf" />,
      desc: `I develop secure and scalable backend systems using Python, Django and MySQL. 
      Includes API development, authentication, admin panels, database models, optimizations and server logic. 
      Clean architecture ensures long-term maintainability.`,
    },
    {
      number: "04",
      title: "Full-Stack Development",
      icon: <FiLayers size={26} color="#8eaadf" />,
      desc: `From UI to database, I build complete end-to-end applications combining frontend React/Next.js with backend Django APIs. 
      Perfectly integrated logic, smooth performance and beautiful design delivered as one powerful system.`,
    },
  ];

  const refs = useRef([]);
  const [visible, setVisible] = useState([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          if (entry.isIntersecting) {
            setVisible((prev) => [...prev, index]);
          }
        });
      },
      { threshold: 0.4 }
    );

    refs.current.forEach((ref) => ref && obs.observe(ref));

    return () => obs.disconnect();
  }, []);

  return (
    <section className="service-wrapper">
      <h1 className="service-title">
        What I can <span>help</span> with.
      </h1>

      {cards.map((card, index) => (
        <div
          className={`service-card ${visible.includes(index) ? "show-card" : ""}`}
          key={index}
          data-index={index}
          ref={(el) => (refs.current[index] = el)}
        >
          <div className="service-icon-box">{card.icon}</div>

          <h2 className="service-heading">{card.title}</h2>

          <p className="service-desc">{card.desc}</p>

          <div className="service-number">{card.number}</div>
        </div>
      ))}
    </section>
  );
}

export default Servicehero;
