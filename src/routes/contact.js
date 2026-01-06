const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { authenticate } = require('../middleware/auth');
const { validateMessage } = require('../middleware/validation');
const { contactLimiter, readLimiter } = require('../middleware/rateLimit');

router.post('/send', contactLimiter, validateMessage, contactController.sendMessage);
router.get('/messages', authenticate, readLimiter, contactController.getMessages);
router.get('/messages/stats', authenticate, contactController.getStats);
router.get('/messages/:id', authenticate, contactController.getMessage);
router.patch('/messages/:id/status', authenticate, contactController.updateMessageStatus);
router.delete('/messages/:id', authenticate, contactController.deleteMessage);

router.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'contact-service' });
});

module.exports = router;
