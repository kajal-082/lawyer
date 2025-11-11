
import React from "react";
import "./HomeCSS.css";
import GridScrollable from "./below_home"

const HeroSection = () => {
  return (
    
    <>
    <section className="hero-section">
      <div className="hero-overlay">
        <h1 className="hero-title">Our Fighting Is for Your Justice</h1>
        <p className="hero-description">
          Connect with expert lawyers, manage cases, and streamline payments
          with AI-powered efficiency.
        </p>
        <div className="hero-buttons">
          <button className="btn-find">Find a Lawyer</button>
          <button className="btn-upload">Upload Case File to Get Suggestions</button>
        </div>
      </div>
    </section>
    <section>
      <GridScrollable/>
    </section>
    </>
  );
};

export default HeroSection;
