
import React from "react";
import "./App.css";

const links = ["Home", "How it works", "Features", "Pricing"];

function App() {
  return (
    <div className="showcase">

      {/* DESKTOP PREVIEW */}
      <div className="preview-row">
        <div className="device-label">DESKTOP</div>

        <div className="desktop-navbar">
          <div className="preview-logo">Logo</div>

          <div className="desktop-links">
            {links.map((link) => (
              <a href="#" key={link}>{link}</a>
            ))}
            <button>Create Account</button>
          </div>
        </div>
      </div>

      {/* TABLET PREVIEW */}
      <div className="preview-row">
        <div className="device-label">TABLET</div>

        <div className="tablet-navbar">
          <div className="preview-logo">Logo</div>

          <div className="tablet-links">
            {links.map((link) => (
              <a href="#" key={link}>{link}</a>
            ))}
            <button>Create Account</button>
          </div>
        </div>
      </div>

      {/* MOBILE PREVIEW */}
      <div className="preview-row">
        <div className="device-label">MOBILE</div>

        <div className="mobile-navbar">
          <div className="preview-logo">Logo</div>

          <div className="mobile-links">
            {links.map((link) => (
              <a href="#" key={link}>{link}</a>
            ))}
          </div>

          <button>Create Account</button>
        </div>
      </div>

    </div>
  );
}

export default App;
