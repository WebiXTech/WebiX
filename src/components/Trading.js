// components/Trading.js - Updated with WhatsApp Buy
import React, { useState } from 'react';
import { FaPlay, FaVideo, FaWhatsapp } from 'react-icons/fa';
import { sendToWhatsApp } from '../utils/whatsappOrder';
import OrderModal from './OrderModal';

const Trading = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const tradingPlans = [
    {
      name: 'Basic to Advance',
      price: '₹3,999',
      features: [
        'Stock Market Basics',
        'Technical Analysis',
        'Chart Patterns',
        'Risk Management',
        '10+ Hours 15 days of class  Content'
      ],
      color: '#00d09c'
    },
    {
      name: 'SMC Course',
      price: '₹4,999',
      features: [
        'Smart Money Concepts',
        'Liquidity Analysis',
        'Order Blocks',
        'Market Structure',
        '15+ Hours 20 days of class Content'
      ],
      color: '#ffb347',
      popular: true
    },
    {
      name: 'SMC + ICT Combo',
      price: '₹9,998',
      features: [
        'Complete SMC + ICT',
        'Institutional Trading',
        'Silver Bullet Strategy',
        'Killzones & Macros',
        '30+ Hours  1 Months of Classes Content'
      ],
      color: '#ff6b6b'
    }
  ];

  const handleEnroll = (plan) => {
    setSelectedPlan(plan);
    setModalOpen(true);
  };

  const handleQuickWhatsApp = (plan) => {
    sendToWhatsApp(plan, 'trading');
  };

  return (
    <section id="trading" className="section-padding">
      <div className="container">
        <h2 className="section-title">Trading Mastery Courses</h2>
        <p className="text-center text-gray mb-5">
          Basic to Advanced level trading classes. Live G-Meet Sessions.
        </p>

        {/* Demo Video Section */}
        <div className="demo-video-container mb-5">
          <div className="video-placeholder" onClick={() => setShowVideo(true)}>
            {!showVideo ? (
              <div className="play-button">
                <FaPlay />
                <span>Watch Demo Class</span>
              </div>
            ) : (
              <iframe
                src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
                title="Demo Trading Class"
                allowFullScreen
              />
            )}
          </div>
        </div>

        {/* Trading Plans */}
        <div className="row">
          {tradingPlans.map((plan, index) => (
            <div key={index} className="col-lg-4 col-md-6 mb-4">
              <div className={`card-custom trading-card ${plan.popular ? 'popular' : ''}`}>
                {plan.popular && <span className="popular-tag">🔥 Most Popular</span>}
                <h3 style={{ color: plan.color }}>{plan.name}</h3>
                <div className="price-tag mb-3">{plan.price}</div>
                <ul className="features-list">
                  {plan.features.map((feature, i) => (
                    <li key={i}>📊 {feature}</li>
                  ))}
                </ul>
                
                <div className="d-grid gap-2">
                  <button 
                    className="btn-custom"
                    onClick={() => handleEnroll(plan)}
                  >
                    Enroll Now
                  </button>
                  
                  <button 
                    className="btn-whatsapp"
                    onClick={() => handleQuickWhatsApp(plan)}
                  >
                    <FaWhatsapp className="me-2" />
                    Quick Enroll
                  </button>
                </div>
                
                <small className="d-block text-center mt-2">
                  <FaVideo /> Live G-Meet Sessions
                </small>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Modal */}
      <OrderModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        item={selectedPlan}
        type="trading"
      />
    </section>
  );
};

export default Trading;