// components/FloatingSocial.js - Add order tracking
import React from 'react';
import { FaWhatsapp, FaTelegram } from 'react-icons/fa';

const FloatingSocial = () => {
  const phoneNumber = '918220595996';
  const whatsappMessage = 'Hi Sir! I need more info about your services.';
  const telegramUsername = '@JK2598';

  // Track WhatsApp clicks
  const handleWhatsAppClick = () => {
    // You can send this to your analytics
    console.log('WhatsApp clicked from floating button');
    
    // Optional: Store in localStorage
    const clicks = JSON.parse(localStorage.getItem('whatsappClicks') || '0');
    localStorage.setItem('whatsappClicks', clicks + 1);
  };

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  const telegramLink = `https://t.me/${telegramUsername}`;

  return (
    <div className="floating-social">
      <a 
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="social-btn whatsapp-btn"
        title="Chat on WhatsApp"
        onClick={handleWhatsAppClick}
      >
        <FaWhatsapp />
      </a>

      <a 
        href={telegramLink}
        target="_blank"
        rel="noopener noreferrer"
        className="social-btn telegram-btn"
        title="Chat on Telegram"
      >
        <FaTelegram />
      </a>
    </div>
  );
};

export default FloatingSocial;