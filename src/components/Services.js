// components/Services.js - Updated with WhatsApp functionality
import React, { useState } from 'react';
import { FaHtml5, FaCss3, FaJs, FaPhp, FaReact, FaDatabase, FaWhatsapp } from 'react-icons/fa';
import { SiBootstrap, SiLaravel, SiOracle } from 'react-icons/si';
import { sendToWhatsApp } from '../utils/whatsappOrder';
import OrderModal from './OrderModal';

const Services = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const techStack = [
    { icon: <FaHtml5 />, name: 'HTML5' },
    { icon: <FaCss3 />, name: 'CSS3' },
    { icon: <SiBootstrap />, name: 'BOOTSTRAP' },
    { icon: <FaJs />, name: 'JavaScript' },
    { icon: <FaPhp />, name: 'PHP' },
    { icon: <SiLaravel />, name: 'LARAVEL' },
    { icon: <FaDatabase />, name: 'MySQL' },
    { icon: <FaReact />, name: 'REACT' },
    { icon: <SiOracle />, name: 'MongoDB' }
  ];

  const pricingData = [
    {
      type: 'Static Website',
      price: '₹5,000 - ₹15,000',
      features: ['5 Pages', 'Responsive Design', 'Contact Form', 'Basic SEO'],
      popular: false
    },
    {
      type: 'Dynamic Website',
      price: '₹20,000 - ₹50,000+',
      features: ['Admin Panel', 'Database Integration', 'User Management', 'Advanced Features'],
      popular: true
    },
    {
      type: 'Billing Software',
      price: 'Custom Quote',
      features: ['Invoice Generation', 'Inventory Management', 'Reports', 'GST Ready'],
      popular: false
    },
    {
      type: 'Mobile Apps',
      price: 'Custom Quote',
      features: ['Android & iOS', 'API Integration', 'Push Notifications', 'Admin Panel'],
      popular: false
    }
  ];

  const handleBuyClick = (item) => {
    setSelectedItem(item);
    setModalOpen(true);
  };

  const handleDirectWhatsApp = (item) => {
    sendToWhatsApp(item, 'development');
  };

  return (
    <section id="services" className="section-padding">
      <div className="container">
        <h2 className="section-title">Enoda Development Services</h2>
        <p className="text-center text-gray mb-5">
          End-to-end web solutions for your business. All modern technologies.
        </p>

        {/* Tech Stack Display */}
        <div className="tech-stack mb-5">
          <div className="row justify-content-center">
            {techStack.map((tech, index) => (
              <div key={index} className="col-4 col-md-2 col-lg-1 mb-3">
                <div className="tech-icon" title={tech.name}>
                  {tech.icon}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="row">
          {pricingData.map((item, index) => (
            <div key={index} className="col-lg-3 col-md-6 mb-4">
              <div className={`card-custom ${item.popular ? 'popular-card' : ''}`}>
                {item.popular && <span className="popular-badge">Most Popular</span>}
                <h3 className="mb-3">{item.type}</h3>
                <div className="price-tag mb-3">{item.price}</div>
                <ul className="features-list">
                  {item.features.map((feature, i) => (
                    <li key={i}>✓ {feature}</li>
                  ))}
                </ul>
                
                {/* Two Button Options */}
                <div className="d-grid gap-2">
                  <button 
                    className="btn-custom"
                    onClick={() => handleBuyClick(item)}
                  >
                    Get Quote
                  </button>
                  
                  <button 
                    className="btn-whatsapp"
                    onClick={() => handleDirectWhatsApp(item)}
                  >
                    <FaWhatsapp className="me-2" />
                    Order via WhatsApp
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Modal */}
      <OrderModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        item={selectedItem}
        type="development"
      />
    </section>
  );
};

export default Services;