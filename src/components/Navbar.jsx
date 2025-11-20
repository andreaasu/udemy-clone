import React from "react";
import { navLinksLeft, navLinksRight, authButtons } from "../data/nav";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left">
          <div className="logo">Udemy</div>
          <nav className="nav-links nav-links-left">
            {navLinksLeft.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="navbar-center">
          <input
            className="search-input"
            type="search"
            placeholder="Search for anything"
          />
        </div>

        <div className="navbar-right">
          <nav className="nav-links nav-links-right">
            {navLinksRight.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <button className="icon-btn" aria-label="Cart">
            🛒
          </button>
          <button className="btn btn-outline">{authButtons.login}</button>
          <button className="btn btn-primary">{authButtons.signup}</button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
