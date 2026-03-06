// components/Hero.js
import React from 'react';
import { FaCode, FaChartLine, FaWindows } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-8 mx-auto text-center">
            <h1 className="hero-title">
              <span className="name-highlight">SOFTWARE</span> - Tech & Trading Solutions
            </h1>
            <p className="hero-subtitle">
              Web Developer | Trading Trainer | Software Solutions Provider
            </p>
            
            <div className="hero-stats row mt-5">
              <div className="col-md-4">
                <div className="stat-item">
                  <FaCode className="stat-icon" />
                  <h3>10+</h3>
                  <p>Websites Launched</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="stat-item">
                  <FaChartLine className="stat-icon" />
                  <h3>30+</h3>
                  <p>Trading Students</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="stat-item">
                  <FaWindows className="stat-icon" />
                  <h3>100+</h3>
                  <p>Software Keys</p>
                </div>
              </div>
            </div>

            <div className="hero-buttons mt-5">
              <button className="btn-custom me-3">Get Started</button>
              <button className="btn-outline-custom">Watch Demo</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;