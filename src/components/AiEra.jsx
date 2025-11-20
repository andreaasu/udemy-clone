import React from "react";
import { aiEra } from "../data/aiEra";

function AiEra() {
  return (
    <section className="ai-era">
      <div className="ai-inner">
        <div className="ai-text">
          <h2>{aiEra.title}</h2>
          <p>{aiEra.body}</p>
          <ul className="ai-list">
            {aiEra.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <button className="btn btn-light">{aiEra.ctaText}</button>
          <p className="ai-price-note">{aiEra.priceNote}</p>
        </div>
      </div>
    </section>
  );
}

export default AiEra;
