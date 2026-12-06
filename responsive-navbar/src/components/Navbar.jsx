
import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar-container">

      <div className="logo">
        Logo
      </div>

      <nav className="nav-menu">

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">How it works</a>
          <a href="#services">Features</a>
          <a href="#contact">Pricing</a>
        </div>

        <button className="account-btn">
          Create Account
        </button>

      </nav>

    </header>
  );
}

export default Navbar;
