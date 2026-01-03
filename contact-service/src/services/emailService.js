const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

const sendContactNotification = async (messageData) => {
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: process.env.ADMIN_EMAIL,
    subject: `New Contact Message: ${messageData.subject || 'No Subject'}`,
    html: `
      New Contact Form Submission
      From: ${messageData.name} (${messageData.email})
      Subject: ${messageData.subject || 'No Subject'}
      Message:
      ${messageData.message}
      
      Received at: ${new Date().toLocaleString()}
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Notification email sent successfully');
  } catch (error) {
    console.error('Failed to send notification email:', error);
  }
};

const sendAutoReply = async (email, name) => {
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'Thank you for contacting us',
    html: `
      Thank you for reaching out!
      Hi ${name},
      We have received your message and will get back to you as soon as possible.
      Best regards,DevPortfolio Team
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Auto-reply email sent successfully');
  } catch (error) {
    console.error('Failed to send auto-reply email:', error);
  }
};

module.exports = {
  sendContactNotification,
  sendAutoReply
};