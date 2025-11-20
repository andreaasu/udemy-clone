import React from "react";
import { trustedText, trustedCompanies } from "../data/trusted";

function Trusted() {
  return (
    <section className="trusted">
      <p className="trusted-text">{trustedText}</p>
      <div className="trusted-logos">
        {trustedCompanies.map((name) => (
          <div key={name} className="trusted-logo">
            {name}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Trusted;
