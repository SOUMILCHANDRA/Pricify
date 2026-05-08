const cron = require('node-cron');
const nodemailer = require('nodemailer');
const Alert = require('../models/Alert');
const { searchAmazon } = require('./amazonService');
const { searchFlipkart } = require('./flipkartService');

// Email Transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendEmail = async (email, product, targetPrice, currentPrice) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: `🔥 Price Drop Alert: ${product}`,
    html: `
      <h2>Good News!</h2>
      <p>The price for <strong>${product}</strong> has dropped below your target of ₹${targetPrice}.</p>
      <p>Current Price: <strong>₹${currentPrice}</strong></p>
      <p>Check it out now on Pricify!</p>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent to ${email}`);
  } catch (error) {
    console.error('❌ Email Send Error:', error.message);
  }
};

const checkAlerts = async () => {
  console.log('⏰ Running Price Alert Check...');
  
  try {
    const activeAlerts = await Alert.find({ triggered: false });
    
    for (const alert of activeAlerts) {
      let currentPrice = null;
      
      // Fetch latest price (simplified: using search service for the specific query)
      if (alert.platform === 'amazon') {
        const results = await searchAmazon(alert.productName);
        const match = results.find(p => p.asin === alert.asin_or_id);
        currentPrice = match?.price?.value || match?.price;
      } else {
        const results = await searchFlipkart(alert.productName);
        const match = results.find(p => p.id === alert.asin_or_id);
        currentPrice = match?.price?.value || match?.price;
      }

      if (currentPrice && currentPrice <= alert.targetPrice) {
        await sendEmail(alert.email, alert.productName, alert.targetPrice, currentPrice);
        alert.triggered = true;
        await alert.save();
      }
    }
  } catch (error) {
    console.error('Alert Worker Error:', error.message);
  }
};

// Schedule check every 6 hours
const startAlertWorker = () => {
  cron.schedule('0 */6 * * *', checkAlerts);
  console.log('👷 Price Alert Worker started (Running every 6 hours)');
};

module.exports = { startAlertWorker, checkAlerts };
