const Message = require('../models/Message');
const { sendContactNotification, sendAutoReply } = require('../services/emailService');

exports.sendMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    
    const messageData = {
      name,
      email,
      subject: subject || 'No Subject',
      message,
      user_id: req.userId || null,
      ip_address: req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress
    };

    const savedMessage = await Message.create(messageData);

    // Send notifications asynchronously
    Promise.all([
      sendContactNotification(messageData),
      sendAutoReply(email, name)
    ]).catch(err => console.error('Email notification error:', err));

    res.status(201).json({ 
      message: 'Message sent successfully',
      data: {
        id: savedMessage.id,
        created_at: savedMessage.created_at
      }
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
};

exports.getMessages = async (req, res) => {
  try {
    const { status, limit, offset } = req.query;

    const messages = await Message.findAll({
      status,
      limit: parseInt(limit) || 50,
      offset: parseInt(offset) || 0
    });

    const total = await Message.count({ status });

    res.json({ messages, total });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
};

exports.getMessage = async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);

    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }

    res.json({ message });
  } catch (error) {
    console.error('Get message error:', error);
    res.status(500).json({ error: 'Failed to fetch message' });
  }
};

exports.updateMessageStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['unread', 'read', 'archived'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const message = await Message.updateStatus(req.params.id, status);

    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }

    res.json({ message: 'Status updated successfully', data: message });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({ error: 'Failed to update status' });
  }
};

exports.deleteMessage = async (req, res) => {
  try {
    const message = await Message.delete(req.params.id);

    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }

    res.json({ message: 'Message deleted successfully' });
  } catch (error) {
    console.error('Delete message error:', error);
    res.status(500).json({ error: 'Failed to delete message' });
  }
};

exports.getStats = async (req, res) => {
  try {
    const stats = await Message.getStats();
    res.json({ stats });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
};