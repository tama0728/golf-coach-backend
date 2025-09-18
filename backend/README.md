# Backend Service - Golf Coach API

Node.js/Express backend service providing REST APIs for user management, authentication, and system administration.

## 🏗️ Architecture

This backend service handles:
- User authentication and authorization (JWT)
- User profile management
- Email notifications
- System notices
- Version management
- API routing to analysis service

## 🚀 Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Start development server
npm run dev
```

### Docker Development

```bash
# Build the container
docker build -t golf-backend .

# Run the container
docker run -p 3000:3000 --env-file .env golf-backend
```

## 📁 Project Structure

```
backend/
├── routes/                 # API route handlers
│   ├── authRoute.js       # Authentication endpoints
│   ├── userRouter.js      # User management
│   ├── mailRouter.js      # Email functionality
│   ├── analysisRouter.js  # Analysis service proxy
│   ├── noticeRouter.js    # System notices
│   └── index.js           # Route aggregation
├── models/                # Database models and utilities
│   ├── database.js        # Database connection and utilities
│   ├── user.js           # User model
│   ├── notice.js         # Notice model
│   └── mail.js           # Email model
├── middleware/            # Express middleware
│   └── auth.js           # JWT authentication middleware
├── swagger/               # API documentation
│   └── swagger.js        # Swagger configuration
├── web/                   # Static web assets
├── uploads/               # File upload directory
├── app.js                # Main application file
├── package.json          # Dependencies and scripts
├── Dockerfile            # Container configuration
└── README.md             # This file
```

## 🔧 Environment Variables

Required environment variables:

```bash
# Database Configuration
DB_HOST=localhost          # Database host
DB_USER=golf_user         # Database username
DB_PASSWORD=password      # Database password
DB=golf_coach_db          # Database name

# JWT Configuration
JWT_SECRET=your-secret-key # JWT signing secret

# Server Configuration
PORT=3000                 # Server port
HOST=0.0.0.0             # Server host
NODE_ENV=development     # Environment

# Email Configuration (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Analysis Service
ANALYSIS_SERVICE_URL=http://localhost:5005
```

## 📚 API Endpoints

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "user_email": "user@example.com",
  "user_pw": "password123",
  "user_nickname": "golfer",
  "batting_side": "right"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "user_email": "user@example.com",
  "user_pw": "password123"
}
```

Response:
```json
{
  "token": "jwt-token-here",
  "user": {
    "user_id": 1,
    "user_email": "user@example.com",
    "user_nickname": "golfer",
    "batting_side": "right"
  }
}
```

### User Management

#### Get User Profile
```http
GET /users/me
Authorization: Bearer jwt-token-here
```

Response:
```json
{
  "user_nickname": "golfer",
  "batting_side": "right",
  "user_email": "user@example.com",
  "profile_image": "assets/profile/profile1.png"
}
```

#### Update Profile Image
```http
PUT /users/me/profile-image
Authorization: Bearer jwt-token-here
Content-Type: application/json

{
  "profile_image": "assets/profile/profile2.png"
}
```

### System

#### Get App Version
```http
GET /api/version
```

#### Health Check
```http
GET /
```

### Notices

#### Get Notices
```http
GET /notice
```

#### Create Notice (Admin)
```http
POST /notice
Content-Type: application/json

{
  "title": "System Maintenance",
  "content": "Scheduled maintenance on Sunday"
}
```

## 🔒 Authentication

The API uses JWT (JSON Web Tokens) for authentication:

1. **Login** to receive a JWT token
2. **Include** the token in the Authorization header: `Bearer <token>`
3. **Protected routes** require valid JWT tokens

### JWT Payload Structure
```json
{
  "user_id": 1,
  "user_email": "user@example.com",
  "iat": 1635724800,
  "exp": 1635811200
}
```

## 🗄️ Database Schema

### User Table
- `user_id` (Primary Key)
- `user_email` (Unique)
- `user_pw` (Hashed)
- `user_nickname`
- `batting_side` (left/right)
- `profile_image_url`
- `created_at`, `updated_at`

### Notice Table
- `notice_id` (Primary Key)
- `title`
- `content`
- `is_active`
- `created_at`, `updated_at`

## 🧪 Testing

### Manual API Testing

```bash
# Health check
curl http://localhost:3000/

# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"user_email":"test@example.com","user_pw":"password123","user_nickname":"tester","batting_side":"right"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"user_email":"test@example.com","user_pw":"password123"}'

# Get profile (with token)
curl -X GET http://localhost:3000/users/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Unit Tests
```bash
npm test
```

## 🚀 Deployment

### Production Build
```bash
# Install production dependencies only
npm ci --only=production

# Start production server
NODE_ENV=production node app.js
```

### Docker Deployment
```bash
# Build production image
docker build -t golf-backend:latest .

# Run container
docker run -d \
  --name golf-backend \
  -p 3000:3000 \
  --env-file .env \
  golf-backend:latest
```

## 📊 Monitoring

### Health Endpoint
- `GET /` - Basic server health check
- Returns server IP and status

### Logging
- Console logging enabled
- Database connection status
- Error handling with structured responses

### Database Connection
- Automatic connection pooling (5 connections)
- Connection health monitoring
- Graceful shutdown handling

## 🔧 Development Notes

### Code Style
- Use ESLint for code linting
- Follow Node.js best practices
- Async/await for database operations

### Security Features
- Password hashing with bcrypt
- JWT token authentication
- Input validation with express-validator
- CORS enabled
- Environment variable protection

### Performance Considerations
- Database connection pooling
- Graceful shutdown handling
- Non-blocking I/O operations

## 🆘 Troubleshooting

### Common Issues

1. **Database Connection Error**
   ```
   Error: connect ECONNREFUSED
   ```
   - Check database service is running
   - Verify connection credentials in `.env`

2. **JWT Token Invalid**
   ```
   Error: jwt malformed
   ```
   - Check JWT_SECRET environment variable
   - Verify token format in Authorization header

3. **Port Already in Use**
   ```
   Error: listen EADDRINUSE :::3000
   ```
   - Change PORT in environment variables
   - Kill process using the port: `lsof -ti:3000 | xargs kill`

### Debug Mode
```bash
DEBUG=app:* npm start
```

## 📝 Contributing

1. Follow existing code structure
2. Add appropriate error handling
3. Update API documentation
4. Include tests for new features
5. Use meaningful commit messages

---

For more information, see the main project README.