import React, { useState } from "react";
import "./Faq.css";
import { Plus } from "lucide-react";

function Faq() {
  const questions = [
    {
      q: "What frontend technologies do you work with?",
      a: "I work with React, Next.js, JavaScript, Tailwind, CSS, and modern UI systems to build fast and interactive user interfaces.",
    },
    {
      q: "Do you build backend APIs as well?",
      a: "Yes. I work with Node.js, Express, Django, and PostgreSQL/MongoDB to create secure and scalable backend systems.",
    },
    {
      q: "Do you offer full-stack development?",
      a: "Absolutely. I design, develop, and connect both frontend and backend to deliver complete functional applications.",
    },
    {
      q: "Can you optimize my website for performance?",
      a: "Yes. I optimize loading speed, image compression, lazy loading, caching, API efficiency, and Lighthouse performance.",
    },
    {
      q: "Is everything fully responsive on all devices?",
      a: "Every project is designed to be responsive across desktops, tablets, and mobile devices with clean modern layouts.",
    },
  ];

  const [active, setActive] = useState(null);

  return (
    <div className="faq-wrapper">
      <h1 className="faq-title">
        <span>Questions,</span> answered.
      </h1>

      <div className="faq-list">
        {questions.map((item, i) => (
          <div
            key={i}
            className={`faq-card ${active === i ? "open" : ""}`}
            onClick={() => setActive(active === i ? null : i)}
          >
            <div className="faq-left">
              <div className={`faq-icon ${active === i ? "rotate" : ""}`}>
                <Plus size={20} />
              </div>
              <h3>{item.q}</h3>
            </div>

            {active === i && <p className="faq-answer">{item.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Faq;
