// components/Software.js - Updated with WhatsApp Buy
import React, { useState } from 'react';
import { FaWindows, FaMicrosoft, FaWhatsapp } from 'react-icons/fa';
import { MdComputer } from 'react-icons/md';
import { sendToWhatsApp } from '../utils/whatsappOrder';
import OrderModal from './OrderModal';

const Software = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSoftware, setSelectedSoftware] = useState(null);

  const softwareKeys = [
    {
      name: 'Windows 10 Pro OEM',
      price: '₹599',
      icon: <FaWindows />,
      features: ['Lifetime License', '1 PC', 'Digital Delivery']
    },
    {
      name: 'Windows 11 Pro OEM',
      price: '₹699',
      icon: <FaWindows />,
      features: ['Lifetime License', '1 PC', 'Digital Delivery']
    },
    {
      name: 'Microsoft Office 2021',
      price: '₹999',
      icon: <FaMicrosoft />,
      features: ['PC/Mac', 'Lifetime License', 'Word, Excel, PPT']
    },
    {
      name: 'Office + Windows Combo',
      price: '₹1,399',
      icon: <MdComputer />,
      features: ['Both Licenses', 'Best Value', 'Instant Delivery']
    }
  ];

  const otherSoftware = [
    { name: 'Antivirus (1 Year)', price: '₹399' },
    { name: 'Adobe Photoshop', price: '₹499' },
    { name: 'Adobe Premiere Pro', price: '₹599' },
    { name: 'AutoCAD', price: 'Contact' },
    { name: 'QuickBooks', price: 'Contact' },
    { name: 'Custom Software', price: 'Contact' }
  ];

  const handleBuy = (item) => {
    setSelectedSoftware(item);
    setModalOpen(true);
  };

  const handleDirectBuy = (item) => {
    sendToWhatsApp(item, 'software');
  };

  return (
    <section id="software" className="section-padding">
      <div className="container">
        <h2 className="section-title">Software & License Keys</h2>
        <p className="text-center text-gray mb-5">
          Genuine software keys at affordable prices. Instant email delivery.
        </p>

        {/* Main Software Grid */}
        <div className="row mb-5">
          {softwareKeys.map((item, index) => (
            <div key={index} className="col-lg-3 col-md-6 mb-4">
              <div className="card-custom software-card text-center">
                <div className="software-icon mb-3">{item.icon}</div>
                <h4>{item.name}</h4>
                <div className="price-tag mb-3">{item.price}</div>
                <ul className="features-list small">
                  {item.features.map((feature, i) => (
                    <li key={i}>✓ {feature}</li>
                  ))}
                </ul>
                
                <div className="d-grid gap-2">
                  <button 
                    className="btn-custom"
                    onClick={() => handleBuy(item)}
                  >
                    Buy Now
                  </button>
                  
                  <button 
                    className="btn-whatsapp"
                    onClick={() => handleDirectBuy(item)}
                  >
                    <FaWhatsapp className="me-2" />
                    Quick Buy
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Software Grid */}
        <h3 className="text-center mb-4">Other Software</h3>
        <div className="row">
          {otherSoftware.map((item, index) => (
            <div key={index} className="col-lg-4 col-md-6 mb-3">
              <div className="other-software-item">
                <span>{item.name}</span>
                <span className="price">{item.price}</span>
                <button 
                  className="btn-small"
                  onClick={() => handleDirectBuy(item)}
                >
                  <FaWhatsapp /> Inquire
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Modal */}
      <OrderModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        item={selectedSoftware}
        type="software"
      />
    </section>
  );
};

export default Software;