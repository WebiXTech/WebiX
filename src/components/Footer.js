// components/Footer.js
import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h4>Webi<span className="accent">X Tech</span> Solutions</h4>
            <p>Your one-stop solution for web development, trading education, and software keys.</p>
          </div>
          
          <div className="col-md-3">
            <h5>Quick Links</h5>
            <ul>
              <li>Services</li>
              <li>Trading Courses</li>
              <li>Software Keys</li>
              <li>About</li>
            </ul>
          </div>
          
          <div className="col-md-3">
            <h5>Contact</h5>
            <ul>
              <li>📞 +91 8220595996</li>
              <li>✉️ jai250298@gmail.com</li>
              <li>📍 Chennai, India</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2026 Webi<span className="accent">X Tech</span> Solutions. All rights reserved.</p>
          <button className="btn-custom">Book Free Consultation</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;