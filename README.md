# EduTechEvent Backend API

A robust NestJS-based REST API for managing educational and technology events with user authentication, event management, and category organization.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Configuration](#environment-configuration)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Development](#development)
- [Deployment](#deployment)

## ✨ Features

- **User Authentication**: JWT-based authentication with Passport.js
- **Event Management**: Create, read, update, and delete events with filtering
- **Event Registration**: Users can register and unregister from events
- **Category Management**: Event categorization system
- **Role-Based Access**: Admin and user role management
- **Caching**: Redis-based caching with in-memory fallback for development
- **Input Validation**: Class validators and DTOs for type-safe endpoints
- **Security**: Password hashing with bcryptjs, JWT token protection

## 🛠️ Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: NestJS 10.x
- **Language**: TypeScript 5.x
- **Database**: PostgreSQL 14+
- **ORM**: TypeORM
- **Authentication**: Passport.js + JWT
- **Caching**: Redis (optional, with in-memory fallback)
- **Validation**: class-validator, class-transformer

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: 18.x or higher ([Download](https://nodejs.org/))
- **npm**: 9.x or higher (comes with Node.js)
- **PostgreSQL**: 14.x or higher ([Download](https://www.postgresql.org/download/))
- **Redis**: 6.x or higher (optional - [Download](https://redis.io/download))

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/edutechevent-backend.git
cd edutechevent-backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Environment File

```bash
cp .env.example .env
```

## ⚙️ Environment Configuration

Edit the `.env` file with appropriate values:

```env
# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/edutechevent
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=your_password
DATABASE_NAME=edutechevent

# JWT Configuration
JWT_SECRET=your_secret_key_here_min_32_characters
JWT_EXPIRATION=7d

# Application
NODE_ENV=development
PORT=3000
API_URL=http://localhost:3000

# Redis (Optional)
REDIS_URL=redis://localhost:6379
REDIS_ENABLED=false

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

### Environment Variables Explanation

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | - |
| `JWT_SECRET` | Secret key for JWT signing (min 32 chars) | - |
| `JWT_EXPIRATION` | JWT token expiration time | 7d |
| `NODE_ENV` | Environment mode (development/production) | development |
| `PORT` | Server port | 3000 |
| `REDIS_ENABLED` | Enable Redis caching | false |
| `FRONTEND_URL` | Frontend origin for CORS | http://localhost:5173 |

## 🗄️ Database Setup

### 1. Create PostgreSQL Database

Connect to PostgreSQL and create the database:

```bash
# Using psql
psql -U postgres
```

```sql
CREATE DATABASE edutechevent;
```

### 2. Auto-Migration

The application uses TypeORM with `synchronize: true` in development mode. Database tables will be created automatically when the app starts.

For production, use migrations:

```bash
npm run typeorm migration:generate
npm run typeorm migration:run
```

## ▶️ Running the Application

### Development Mode

Start the application with hot-reload:

```bash
npm run start:dev
```

The API will be available at `http://localhost:3000`

### Production Mode

Build and start the application:

```bash
npm run build
npm run start
```

## 📚 API Documentation

### Base URL

```
http://localhost:3000/api
```

### Authentication Endpoints

#### Register User
```
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123",
  "fullName": "John Doe"
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123"
}

Response:
{
  "access_token": "eyJhbGc...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "fullName": "John Doe"
  }
}
```

### Events Endpoints

#### Get All Events
```
GET /events?category=tech&status=upcoming&limit=10&offset=0
Authorization: Bearer {token}
```

#### Get Event Details
```
GET /events/:id
Authorization: Bearer {token}
```

#### Create Event
```
POST /events
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Tech Summit 2024",
  "description": "Annual tech conference",
  "startDate": "2024-12-01T10:00:00Z",
  "endDate": "2024-12-01T18:00:00Z",
  "location": "Convention Center",
  "maxAttendees": 500,
  "categoryId": "category-uuid"
}
```

#### Register for Event
```
POST /events/:id/register
Authorization: Bearer {token}
```

#### Unregister from Event
```
DELETE /events/:id/register
Authorization: Bearer {token}
```

### Categories Endpoints

#### Get All Categories
```
GET /categories
```

#### Get Category Events
```
GET /categories/:id/events
```

## 📁 Project Structure

```
src/
├── app.module.ts              # Main application module
├── main.ts                    # Application entry point
├── auth/                      # Authentication module
│   ├── auth.controller.ts     # Auth routes
│   ├── auth.service.ts        # Auth logic
│   ├── auth.module.ts         # Auth module definition
│   ├── dto/
│   │   └── auth.dto.ts        # Authentication DTOs
│   ├── guards/
│   │   ├── jwt-auth.guard.ts  # JWT protection guard
│   │   └── optional-jwt.guard.ts
│   └── strategies/
│       └── jwt.strategy.ts    # JWT strategy
├── events/                    # Events module
│   ├── events.controller.ts   # Event routes
│   ├── events.service.ts      # Event logic
│   ├── events.module.ts       # Event module definition
│   ├── event.entity.ts        # Event database entity
│   ├── event-registration.entity.ts
│   └── dto/
│       ├── create-event.dto.ts
│       └── query-events.dto.ts
├── categories/                # Categories module
│   ├── categories.controller.ts
│   ├── categories.service.ts
│   ├── categories.module.ts
│   └── category.entity.ts
└── users/                     # Users module
    ├── users.module.ts
    └── user.entity.ts
```

## 🔧 Development

### Running Tests

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

### Code Quality

```bash
# Lint code
npm run lint

# Format code
npm run format
```

### Debug Mode

```bash
# Enable Node debugger
node --inspect-brk -r tsconfig-paths/register -r ts-node/register src/main.ts
```

Then open `chrome://inspect` in Chrome DevTools.

## 🐳 Docker Deployment

### Build Docker Image

```bash
docker build -t edutechevent-backend:latest .
```

### Run Container

```bash
docker run -p 3000:3000 \
  --env-file .env \
  --name edutechevent-api \
  edutechevent-backend:latest
```

### Docker Compose

```bash
docker-compose up -d
```

## 📦 Available Scripts

```bash
npm run start:dev        # Start with hot reload
npm run build           # Build for production
npm run start           # Start production build
npm run lint            # Run ESLint
npm run format          # Format code with Prettier
npm run test            # Run unit tests
npm run test:e2e        # Run E2E tests
npm run test:cov        # Run tests with coverage
```

## 🔐 Security Best Practices

- ✅ Always use HTTPS in production
- ✅ Keep JWT_SECRET secure and use a strong key
- ✅ Validate and sanitize all user inputs
- ✅ Use prepared statements to prevent SQL injection
- ✅ Implement rate limiting on public endpoints
- ✅ Set appropriate CORS headers
- ✅ Keep dependencies updated

## 📝 API Error Handling

The API returns standardized error responses:

```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request"
}
```

Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## 🔄 CORS Configuration

By default, CORS is enabled for the frontend URL specified in the environment. Modify CORS settings in `src/main.ts` if needed.

## 🚀 Deployment

### Vercel Deployment

```bash
npm i -g vercel
vercel
```

### Heroku Deployment

```bash
heroku create edutechevent-api
git push heroku main
```

### AWS/DigitalOcean

See deployment documentation in the wiki.

## 🐛 Troubleshooting

### Database Connection Issues

```bash
# Test PostgreSQL connection
psql -h localhost -U postgres -d edutechevent
```

### Port Already in Use

```bash
# Change PORT in .env or kill process
lsof -i :3000
kill -9 <PID>
```

### Module Not Found Errors

```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
```

## 📚 Additional Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [TypeORM Documentation](https://typeorm.io/)
- [Passport.js Documentation](https://www.passportjs.org/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📧 Support

For support, email support@edutechevent.com or open an issue on the repository.

---

**Last Updated**: June 2024
**Maintainer**: [Your Name/Team]
