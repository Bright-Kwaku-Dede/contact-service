# Contact Service

Contact and messaging microservice for the DevPortfolio application. Handles contact form submissions, email notifications, and message management.

## 🚀 Features

- Contact form submissions
- Email notifications to admin
- Auto-reply emails to users
- Message status management (unread, read, archived)
- Message history and statistics
- Rate limiting to prevent spam
- IP address tracking
- Admin dashboard for managing messages

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL
- **Email:** Nodemailer
- **Authentication:** JWT verification (for admin routes)
- **Security:** Helmet, express-rate-limit
- **Validation:** express-validator

## 📋 Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- SMTP email account (Gmail, SendGrid, etc.)
- npm or yarn

## 🔧 Installation

1. Clone the repository:
\\\ash
git clone https://github.com/yourusername/contact-service.git
cd contact-service
\\\

2. Install dependencies:
\\\ash
npm install
\\\

3. Create a \.env\ file:
\\\nv
PORT=3005
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/contact_db

AUTH_SERVICE_URL=http://localhost:3001

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=contact@devportfolio.com
ADMIN_EMAIL=admin@devportfolio.com

ALLOWED_ORIGINS=http://localhost:3000
\\\

4. Create the database:
\\\sql
CREATE DATABASE contact_db;
\\\

5. Start the service:
\\\ash
npm start
\\\

## 📡 API Endpoints

### Public Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | \/api/contact/send\ | Submit contact form | No |
| GET | \/api/contact/health\ | Health check | No |

### Admin Routes (Auth Required)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | \/api/contact/messages\ | Get all messages | Yes |
| GET | \/api/contact/messages/stats\ | Get message statistics | Yes |
| GET | \/api/contact/messages/:id\ | Get single message | Yes |
| PATCH | \/api/contact/messages/:id/status\ | Update message status | Yes |
| DELETE | \/api/contact/messages/:id\ | Delete message | Yes |

## 📝 Example Requests

### Send Contact Message
\\\ash
curl -X POST http://localhost:3005/api/contact/send \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Inquiry about services",
    "message": "I would like to know more about..."
  }'
\\\

### Get All Messages (Admin)
\\\ash
curl -X GET http://localhost:3005/api/contact/messages \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
\\\

### Update Message Status (Admin)
\\\ash
curl -X PATCH http://localhost:3005/api/contact/messages/123/status \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -d '{
    "status": "read"
  }'
\\\

### Get Statistics (Admin)
\\\ash
curl -X GET http://localhost:3005/api/contact/messages/stats \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
\\\

## 🗄️ Database Schema

### Messages Table
\\\sql
CREATE TABLE messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(500),
  message TEXT NOT NULL,
  user_id INTEGER,
  status VARCHAR(50) DEFAULT 'unread',
  ip_address VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  read_at TIMESTAMP
);
\\\

## 🔒 Security Features

- Rate limiting (5 messages per 15 minutes per IP)
- Input validation and sanitization
- XSS protection
- CSRF protection
- SQL injection prevention
- Email validation
- Spam detection via rate limiting

## 🌐 Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| PORT | Server port | No | 3005 |
| NODE_ENV | Environment | No | development |
| DATABASE_URL | PostgreSQL connection | Yes | - |
| AUTH_SERVICE_URL | Auth service URL | Yes | - |
| EMAIL_HOST | SMTP server | Yes | - |
| EMAIL_PORT | SMTP port | No | 587 |
| EMAIL_USER | SMTP username | Yes | - |
| EMAIL_PASSWORD | SMTP password | Yes | - |
| EMAIL_FROM | Sender email | Yes | - |
| ADMIN_EMAIL | Admin notification email | Yes | - |
| ALLOWED_ORIGINS | CORS origins | No | * |

## 📧 Email Configuration

### Gmail Setup
1. Enable 2-factor authentication
2. Generate App Password
3. Use App Password in \EMAIL_PASSWORD\

### Other SMTP Providers
- SendGrid
- Mailgun
- AWS SES
- Custom SMTP server

## 🚀 Deployment

### Railway/Render

1. Push to GitHub
2. Connect repository
3. Add environment variables
4. Add PostgreSQL database
5. Deploy!

### Docker

\\\dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3005
CMD ["npm", "start"]
\\\

## 📊 Project Structure

\\\
contact-service/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── contactController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── validation.js
│   │   └── rateLimit.js
│   ├── models/
│   │   └── Message.js
│   ├── routes/
│   │   └── contact.js
│   ├── services/
│   │   ├── emailService.js
│   │   └── authService.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
\\\

## 📄 License

MIT

## 👤 Author

Your Name
- GitHub: [@Ughigha](https://github.com/bright-kwaku-dede)
