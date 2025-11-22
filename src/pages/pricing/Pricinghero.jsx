import React, { useState, useEffect, useRef } from "react";
import "./Pricinghero.css";

function Pricinghero() {
  const [billing, setBilling] = useState("monthly");
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setAnimate(true);
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  const yearlyPlans = [
    {
      title: "Full-Stack Development",
      sub: "From UI to database. Complete systems.",
      price: "$0",
      desc: "Perfect for brands that need an entire application: backend, frontend and deployment.",
      button: "Start Full-Stack Project",
      badge: "BEST VALUE",
      features: [
        "✔ React + Django Stack",
        "✔ Admin Dashboard",
        "✔ API + Database System",
        "✔ Authentication & Security",
      ]
    },

    {
      title: "Advanced UI Engineering",
      sub: "High-end frontend performance & motion.",
      price: "$0",
      desc: "For companies that need breathtaking UI, smooth motion, and premium interactions.",
      button: "Start UI Engineering",
      badge: "",
      features: [
        "✔ Framer Motion / GSAP Interactions",
        "✔ Component Architecture",
        "✔ Custom React Hooks",
        "✔ Performance Optimization",
        "✔ Complex UI Animations"
      ]
    }
  ];

  const monthlyPlans = [
    {
      title: "Frontend Development",
      sub: "Clean, modern, interactive UI.",
      price: "$0",
      desc: "Perfect for startups needing a stunning responsive interface.",
      button: "Start Frontend Project",
      badge: "POPULAR",
      features: [
        "✔ Custom UI/UX Design",
        "✔ React / Next.js Development",
        "✔ Responsive Layout",
        "✔ Animations & Interactions",
        "✔ SEO-friendly frontend"
      ]
    },

    {
      title: "Backend Development",
      sub: "Fast, secure, scalable APIs.",
      price: "$0",
      desc: "Ideal for businesses needing backend systems or APIs.",
      button: "Start Backend Project",
      badge: "",
      features: [
        "✔ Django / Node Backend",
        "✔ Secure Authentication",
        "✔ REST API Development",
        "✔ Database Modeling",
        "✔ Deployment & Optimization"
      ]
    }
  ];

  const plans = billing === "monthly" ? monthlyPlans : yearlyPlans;

  return (
    <div className={`pricing-wrapper ${animate ? "show-section" : ""}`} ref={sectionRef}>
      <h1 className="pricing-title">
        Two ways to <span>begin.</span>
      </h1>

      <div className="billing-switch">
        <button
          className={billing === "monthly" ? "active" : ""}
          onClick={() => {
            setAnimate(false);
            setBilling("monthly");
            setTimeout(() => setAnimate(true), 80);
          }}
        >
          Monthly
        </button>

        <button
          className={billing === "yearly" ? "active" : ""}
          onClick={() => {
            setAnimate(false);
            setBilling("yearly");
            setTimeout(() => setAnimate(true), 80);
          }}
        >
          Yearly
        </button>
      </div>

      <div className="pricing-cards switch-animate">
        {plans.map((plan, i) => (
          <div key={i} className="pricing-card">
            {plan.badge && <div className="badge">{plan.badge}</div>}

            <h2 className="p-title">{plan.title}</h2>
            <p className="p-sub">{plan.sub}</p>

            <h3 className="p-price">{plan.price}</h3>
            <p className="p-sm">{plan.desc}</p>

            <button className="p-btn">{plan.button}</button>

            <div className="p-list">
              {plan.features.map((feature, idx) => (
                <p key={idx}>{feature}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Pricinghero;
