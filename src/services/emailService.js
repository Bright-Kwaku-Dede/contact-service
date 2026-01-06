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
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.ADMIN_EMAIL,
      subject: `New Contact Message: ${messageData.subject}`,
      html: `
        <h2>New Contact Message</h2>
        <p><strong>From:</strong> ${messageData.name} (${messageData.email})</p>
        <p><strong>Subject:</strong> ${messageData.subject}</p>
        <p><strong>Message:</strong></p>
        <p>${messageData.message}</p>
      `
    });
  } catch (error) {
    console.error('Failed to send notification email:', error);
  }
};

const sendAutoReply = async (email, name) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Thank you for contacting us',
      html: `
        <h2>Thank you for your message, ${name}!</h2>
        <p>We have received your message and will get back to you as soon as possible.</p>
        <p>Best regards,<br>The Team</p>
      `
    });
  } catch (error) {
    console.error('Failed to send auto-reply email:', error);
  }
};

module.exports = { sendContactNotification, sendAutoReply };
