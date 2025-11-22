import React from "react";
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

import "./Homehero.css";

function Homehero() {
  return (
    <div className="hero-wrapper">

      <div className="hero-marquee">
        <p>MANU ISHAN  • MANU ISHAN • MANU ISHAN • MANU ISHAN •</p>
      </div>

      <div className="hero-inner">
        <img
          src="/myphoto.jpeg"
          alt="hero-img"
          className="hero-image"
        />

        <p className="hero-line">
             FULL-STACK DEVELOPER,<br /> BUILDING MODERN WEB EXPERIENCES
        </p>
      </div>

    </div>
    
  );
}

export default Homehero;
