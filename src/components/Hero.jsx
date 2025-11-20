import React from "react";
import { heroContent } from "../data/hero";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <h1>{heroContent.title}</h1>
          <p>{heroContent.body}</p>
          <button className="btn btn-primary hero-cta">
            {heroContent.ctaText}
          </button>
        </div>
        <div className="hero-art">
          <div className="hero-figure" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
