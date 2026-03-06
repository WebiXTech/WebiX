// src/utils/whatsappOrder.js

// Unga WhatsApp number (with country code, no + or spaces)
const PHONE_NUMBER = '918220595996'; // Example: 919876543210

// Function to encode message for URL
const encodeMessage = (message) => encodeURIComponent(message);

// Function to generate order message based on item type
export const generateOrderMessage = (item, type) => {
  const currentDate = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full',
    timeStyle: 'short'
  });

  let message = '';

  switch(type) {
    case 'development':
      message = `🖥️ *New Development Service Inquiry*
━━━━━━━━━━━━━━━━━━━━━
📌 *Service:* ${item.type}
💰 *Price:* ${item.price}
📅 *Date:* ${currentDate}

👤 *Customer Details:*
• Name: [Customer Name]
• Phone: [Customer Phone]
• Email: [Customer Email]

📝 *Requirements:*
[Please share your requirements]

━━━━━━━━━━━━━━━━━━━━━
✅ Reply to this message to confirm`;
      break;

    case 'trading':
      message = `📊 *New Trading Course Enrollment*
━━━━━━━━━━━━━━━━━━━━━
🎓 *Course:* ${item.name}
💵 *Price:* ${item.price}
📅 *Date:* ${currentDate}

👤 *Student Details:*
• Name: [Your Name]
• Phone: [Your Phone]
• Email: [Your Email]

📚 *Experience Level:*
[Beginner/Intermediate/Advanced]

━━━━━━━━━━━━━━━━━━━━━
✅ Reply to confirm enrollment`;
      break;

    case 'software':
      message = `💻 *New Software Key Order*
━━━━━━━━━━━━━━━━━━━━━
🖥️ *Software:* ${item.name}
💰 *Price:* ${item.price}
📅 *Date:* ${currentDate}

👤 *Buyer Details:*
• Name: [Your Name]
• Phone: [Your Phone]
• Email: [Your Email]

💿 *System Details:*
• OS: [Windows/Mac]
• Version: [10/11/etc]

━━━━━━━━━━━━━━━━━━━━━
✅ Reply to process payment`;
      break;

    case 'general':
      message = `📋 *New Inquiry*
━━━━━━━━━━━━━━━━━━━━━
ℹ️ *Service:* ${item.name}
💰 *Price:* ${item.price || 'Contact for Price'}
📅 *Date:* ${currentDate}

👤 *Contact Details:*
• Name: [Your Name]
• Phone: [Your Phone]
• Email: [Your Email]

📝 *Message:*
[Your message here]

━━━━━━━━━━━━━━━━━━━━━`;
      break;

    default:
      message = `🛒 *New Order*
━━━━━━━━━━━━━━━━━━━━━
📦 *Item:* ${item.name || item.type}
💰 *Price:* ${item.price}
📅 *Date:* ${currentDate}

━━━━━━━━━━━━━━━━━━━━━`;
  }

  return message;
};

// Main function to open WhatsApp with order details
export const sendToWhatsApp = (item, type = 'general') => {
  const message = generateOrderMessage(item, type);
  const encodedMessage = encodeMessage(message);
  const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodedMessage}`;
  
  // Open WhatsApp in new tab
  window.open(whatsappUrl, '_blank');
  
  // Optional: Track the click
  console.log('WhatsApp order initiated:', { item, type, timestamp: new Date().toISOString() });
};

// Function for quick order with just name and price
export const quickOrder = (name, price) => {
  sendToWhatsApp({ name, price }, 'general');
};