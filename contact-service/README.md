# Contact/Messaging Service

A robust backend microservice for handling contact form submissions, storing user messages, and sending automated email notifications. Built with Node.js, Express, and MongoDB.

## 🚀 Features

- **Message Persistence**: Saves all incoming contact form data to MongoDB.
- **Email Notifications**: Automated alerts to admin when a new message is received via Nodemailer.
- **Security & Validation**:
  - **Rate Limiting**: Prevents spam submissions from the same IP.
  - **Input Validation**: Ensures clean data using middleware.
  - **JWT Authentication**: Protects the route for viewing messages.
- **Deployment Ready**: Configured for Railway using `railway.toml`.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (via Mongoose)
- **Security**: JSON Web Tokens (JWT), bcryptjs
- **Email**: Nodemailer
- **Deployment**: Railway

## 📂 Directory Structure

```text
contact-service/
├── src/
│   ├── config/          # Database connection
│   ├── middleware/      # Auth, Rate limiting, Validation
│   ├── models/          # Mongoose Schemas (Message)
│   ├── routes/          # API Route definitions
│   ├── controllers/     # Business logic
│   ├── services/        # Email and Auth logic
│   └── server.js        # Entry point
├── .env.example         # Template for environment variables
├── railway.toml         # Deployment config
└── README.md