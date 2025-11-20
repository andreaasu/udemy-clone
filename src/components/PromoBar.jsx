import React from "react";
import { promo } from "../data/promo";

function PromoBar() {
  return (
    <div className="promo-bar">
      <div className="promo-inner">
        <span className="promo-text">
          {promo.line1} <strong>{promo.line2}</strong>
        </span>
        <button className="btn btn-sm btn-inverted">{promo.buttonText}</button>
      </div>
    </div>
  );
}

export default PromoBar;
