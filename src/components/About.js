// components/About.js
import React from 'react';
import { FaPhone, FaEnvelope, FaInstagram, FaTelegram } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="row align-items-center">
          <div className="col-lg-4 text-center mb-4 mb-lg-0">
            <div className="profile-photo">
              <img 
                src="/images/your-photo.jpg" 
                alt="Profile" 
                className="rounded-circle img-fluid"
                style={{ maxWidth: '250px', border: '4px solid #00d09c' }}
              />
            </div>
          </div>
          
          <div className="col-lg-8">
            <div className="about-content">
              <h3>Hi, I'm <span className="name-highlight">Jayakumar</span></h3>
              
              
              <div className="current-work mb-4">
                <h4>💼 What I Do Now</h4>
                <ul>
                  <li>✅ Full-stack Web Developer (React, Laravel, PHP)</li>
                  <li>✅ Trading Trainer (SMC, ICT Concepts)</li>
                  <li>✅ Software Solution Provider</li>
                </ul>
              </div>
              
              <div className="philosophy mb-4">
                <h4>🎯 My Mission</h4>
                <p>
                  "Quality websites for businesses, simple trading education, 
                  and genuine software keys at affordable prices."
                </p>
              </div>
              
              <div className="contact-info">
                <h4>📞 Contact Me</h4>
                <div className="contact-grid">
                  <div className="contact-item">
                    <FaPhone /> +91 8220595996
                  </div>
                  <div className="contact-item">
                    <FaEnvelope /> jai250298@gmail.com
                  </div>
                  <div className="contact-item">
                    <FaInstagram /> @jaikumarnandakumar002
                  </div>
                  <div className="contact-item">
                    <FaTelegram /> @JK2598
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;