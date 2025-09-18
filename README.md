# Golf Coach Application

A comprehensive golf swing analysis platform consisting of microservices for user management, swing analysis, and data persistence.

## 🏗️ Architecture

This application is built using a microservices architecture with Docker containers:

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│     Nginx       │    │    Backend      │    │    Analysis     │    │    Database     │
│  Reverse Proxy  │◄──►│   (Node.js)     │◄──►│   (Python)      │    │   (MariaDB)     │
│     Port 80     │    │    Port 3000    │    │    Port 5005    │    │   Port 3306     │
└─────────────────┘    └─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Services Overview

- **Backend Service**: Node.js/Express API for user authentication, profile management, email notifications, and routing
- **Analysis Service**: Python/Flask service for golf swing video analysis using MediaPipe and computer vision
- **Database Service**: MariaDB for persistent data storage with user profiles, notices, and analysis results
- **Nginx**: Reverse proxy for load balancing and SSL termination

## 🚀 Quick Start

### Prerequisites

- Docker & Docker Compose
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/tama0728/golf-coach-backend.git
   cd golf-coach-backend
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env file with your configuration
   ```

3. **Start all services**
   ```bash
   docker-compose up -d
   ```

4. **Verify services are running**
   ```bash
   docker-compose ps
   ```

### Access Points

- **API Documentation**: http://localhost/api-docs (Swagger UI)
- **Backend Health**: http://localhost/
- **Analysis Health**: http://localhost/health
- **Database**: localhost:3306

## 📁 Project Structure

```
golf-coach-app/
├── backend/                 # Node.js Backend Service
│   ├── routes/             # API route handlers
│   │   ├── authRoute.js    # Authentication endpoints
│   │   ├── userRouter.js   # User management
│   │   ├── mailRouter.js   # Email functionality
│   │   ├── analysisRouter.js # Analysis service proxy
│   │   └── noticeRouter.js # System notices
│   ├── models/             # Database models and utilities
│   │   ├── database.js     # Database connection
│   │   ├── user.js         # User model
│   │   ├── notice.js       # Notice model
│   │   └── mail.js         # Email model
│   ├── middleware/         # Express middleware
│   │   └── auth.js         # JWT authentication middleware
│   ├── swagger/            # API documentation
│   ├── Dockerfile          # Backend container config
│   └── package.json        # Node.js dependencies
├── analysis/               # Python Analysis Service
│   ├── server.py           # Flask application main file
│   ├── MediaPipe_class.py  # MediaPipe wrapper and analysis logic
│   ├── process_swing.py    # Video processing utilities
│   ├── run_swing_analyer.py # Main analysis orchestrator
│   ├── uploads/            # Uploaded video files
│   ├── processed/          # Analysis results and outputs
│   ├── Dockerfile          # Analysis container config
│   └── requirements.txt    # Python dependencies
├── db/                     # Database Configuration
│   ├── init/               # Database initialization scripts
│   │   └── 01-schema.sql   # Initial database schema
│   └── README.md           # Database documentation
├── nginx/                  # Reverse Proxy Configuration
│   └── nginx.conf          # Nginx configuration
├── docker-compose.yml      # Multi-service orchestration
├── .env.example           # Environment variables template
└── README.md              # This file
```

## 🔧 Development

### Running Individual Services

#### Backend Development
```bash
cd backend
npm install
npm run dev  # Development mode with hot reload
```

#### Analysis Development
```bash
cd analysis
pip install -r requirements.txt
python server.py
```

#### Database Access
```bash
docker-compose exec db mysql -u golf_user -p golf_coach_db
```

### Environment Variables

Key environment variables in `.env`:

```bash
# Database Configuration
DB_HOST=localhost
DB_USER=golf_user
DB_PASSWORD=golf_pass_2024
DB=golf_coach_db

# JWT Configuration
JWT_SECRET=your-secret-key

# Server Configuration
PORT=3000
HOST=0.0.0.0
NODE_ENV=development

# Email Configuration (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Analysis Service
ANALYSIS_SERVICE_URL=http://localhost:5005
```

## 📚 API Documentation

The API provides comprehensive endpoints for user management, golf swing analysis, and system administration. Full Swagger documentation is available at http://localhost/api-docs.

### Authentication Endpoints
- `POST /api/auth/register` - User registration with email, password, nickname, and batting side
- `POST /api/auth/login` - User login returning JWT token
- `POST /api/auth/logout` - User logout

### User Management
- `GET /users/me` - Get user profile information
- `PUT /users/me/profile-image` - Update user profile image

### Golf Swing Analysis
- `POST /upload` - Upload video file for swing analysis (supports MP4, MOV, AVI)
- `GET /download/video/{file_id}` - Download processed video with swing overlays
- `GET /download/images/{file_id}` - Download analysis images as ZIP
- `GET /download/image/{position}/{file_id}` - Download specific frame images (address, top, contact)
- `GET /result/{file_id}` - Get detailed swing analysis results with pose landmarks
- `GET /score/{file_id}` - Get swing scoring and recommendations

### System Endpoints
- `GET /api/version` - Get application version
- `GET /health` - Health check for all services
- `GET /notice` - Get system notices and announcements
- `POST /notice` - Create system notice (admin only)

### Email Services
- Email notification system for user actions and system alerts
- SMTP configuration for various email providers

## 🧪 Testing

### Running Tests
```bash
# Backend tests
cd backend
npm test

# Analysis service tests (if available)
cd analysis
python -m pytest tests/
```

### Manual API Testing
```bash
# Test backend health
curl http://localhost:3000/

# Test analysis health
curl http://localhost:5005/health

# Register user
curl -X POST http://localhost/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"user_email":"test@example.com","user_pw":"password123","user_nickname":"tester","batting_side":"right"}'

# Login user
curl -X POST http://localhost/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"user_email":"test@example.com","user_pw":"password123"}'

# Upload test video for analysis
curl -X POST -F "video=@test_swing.mp4" http://localhost/upload

# Get analysis results
curl http://localhost/result/{file_id}
```

### Database Testing
```bash
# Test database connection
docker exec golf-db mysql -u golf_user -pgolf_pass_2024 \
  -e "SELECT NOW(), USER(), DATABASE()" golf_coach_db

# Test from backend container
docker exec golf-backend node -e "
  const mariadb = require('mariadb');
  const pool = mariadb.createPool({
    host: 'db',
    user: 'golf_user',
    password: 'golf_pass_2024',
    database: 'golf_coach_db'
  });
  pool.getConnection().then(conn => {
    console.log('Database connected successfully');
    conn.release();
  }).catch(err => console.error('Connection failed:', err));
"
```

## 🚀 Deployment

### Production Deployment

1. **Set production environment variables**
   ```bash
   export NODE_ENV=production
   export DB_PASSWORD=strong-production-password
   export JWT_SECRET=secure-jwt-secret
   ```

2. **Deploy with Docker Compose**
   ```bash
   docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
   ```

3. **SSL Setup** (Optional)
   ```bash
   # Add SSL certificates to nginx/ssl/
   # Update nginx.conf for HTTPS
   ```

### Scaling Services

```bash
# Scale analysis service for high load
docker-compose up -d --scale analysis=3

# Scale backend service
docker-compose up -d --scale backend=2
```

## 🔒 Security Considerations

- Change default passwords in production
- Use strong JWT secrets
- Enable HTTPS with SSL certificates
- Implement rate limiting (configured in Nginx)
- Regular security updates for base images

## 📊 Monitoring & Maintenance

### Service Monitoring
```bash
# View all service logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f analysis
docker-compose logs -f db

# Check service status
docker-compose ps

# Monitor resource usage
docker stats
```

### Database Management
```bash
# Create full database backup
docker exec golf-db mysqldump -u golf_user -pgolf_pass_2024 \
  golf_coach_db > backup_$(date +%Y%m%d).sql

# Restore database backup
docker exec -i golf-db mysql -u golf_user -pgolf_pass_2024 \
  golf_coach_db < backup_20241018.sql

# Check database size and table status
docker exec golf-db mysql -u golf_user -pgolf_pass_2024 \
  -e "SELECT table_name, ROUND((data_length + index_length) / 1024 / 1024, 2) AS 'Size (MB)' FROM information_schema.TABLES WHERE table_schema = 'golf_coach_db';" golf_coach_db
```

### Analysis Service Maintenance
```bash
# Check disk usage for uploads and processed files
du -sh analysis/uploads/ analysis/processed/

# Manual cleanup of old files (older than 12 hours)
find analysis/uploads/ -mtime +0.5 -delete
find analysis/processed/ -mtime +0.5 -delete

# Monitor processing performance
curl http://localhost:5005/health
```

### System Cleanup
```bash
# Remove unused Docker images and containers
docker system prune -a

# Clean old logs
docker logs golf-backend --tail 1000
docker logs golf-analysis --tail 1000
docker logs golf-db --tail 1000
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support & Troubleshooting

### Common Issues

1. **Database Connection Error**
   ```
   Error: connect ECONNREFUSED
   ```
   - Check if database service is running: `docker-compose ps`
   - Verify connection credentials in `.env`
   - Ensure database container is accessible from backend

2. **Analysis Service Memory Error**
   ```
   MemoryError during video analysis
   ```
   - Reduce video resolution or file size
   - Increase Docker container memory limits
   - Check available system memory

3. **Port Already in Use**
   ```
   Error: listen EADDRINUSE :::3000
   ```
   - Change PORT in environment variables
   - Kill process using the port: `lsof -ti:3000 | xargs kill`

4. **Video Processing Failed**
   ```
   Error: Could not read video file
   ```
   - Verify file format (MP4, MOV, AVI supported)
   - Check file corruption and size limits
   - Ensure sufficient disk space

### Getting Help
1. Check service logs: `docker-compose logs [service-name]`
2. Verify environment variables in `.env`
3. Check existing issues in the repository
4. Create a new issue with detailed description including:
   - Error messages and logs
   - Environment details (OS, Docker version)
   - Steps to reproduce

---

Made with ❤️ for golf enthusiasts