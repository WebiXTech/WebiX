// src/components/OrderModal.js
import React, { useState } from 'react';
import { FaTimes, FaWhatsapp } from 'react-icons/fa';
import { sendToWhatsApp } from '../utils/whatsappOrder';

const OrderModal = ({ isOpen, onClose, item, type }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    requirements: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Add customer details to item
    const orderItem = {
      ...item,
      customerName: formData.name,
      customerPhone: formData.phone,
      customerEmail: formData.email,
      requirements: formData.requirements
    };

    sendToWhatsApp(orderItem, type);
    onClose();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          <FaTimes />
        </button>

        <h3 className="modal-title">
          <FaWhatsapp className="me-2" />
          Complete Your Order
        </h3>

        <div className="order-summary mb-4">
          <h4>Order Summary:</h4>
          <p><strong>Item:</strong> {item.name || item.type}</p>
          <p><strong>Price:</strong> {item.price}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label>Your Name *</label>
            <input
              type="text"
              name="name"
              className="form-control"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group mb-3">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phone"
              className="form-control"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your WhatsApp number"
            />
          </div>

          <div className="form-group mb-3">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email (optional)"
            />
          </div>

          <div className="form-group mb-4">
            <label>Requirements / Message</label>
            <textarea
              name="requirements"
              className="form-control"
              rows="3"
              value={formData.requirements}
              onChange={handleChange}
              placeholder="Tell us more about your requirements..."
            />
          </div>

          <button type="submit" className="btn-custom w-100">
            <FaWhatsapp className="me-2" />
            Send Order via WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
};

export default OrderModal;