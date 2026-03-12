# startup_project_03_auth_jwt_api
"RESTful API with JWT Authentication - Mini project for backend internship",


# JWT Authentication API

A production-ready REST API with JWT authentication, user registration, login, and protected routes.

## Features

- ✅ User registration with password hashing (bcrypt)
- ✅ User login with JWT token generation
- ✅ Token refresh mechanism
- ✅ Protected routes with JWT verification
- ✅ Role-based authorization (user/admin)
- ✅ Password change detection (invalidates old tokens)
- ✅ Account deactivation support
- ✅ Input validation using Joi
- ✅ Rate limiting on auth routes
- ✅ MongoDB integration with Mongoose
- ✅ MVC architecture
- ✅ Centralized error handling
- ✅ Docker support (dev & prod with MongoDB)
- ✅ GitHub Actions CI/CD with security scanning
- ✅ Thunder Client test collection

## Tech Stack

- Node.js 18+
- Express.js 4
- MongoDB 6 with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Joi for validation
- Docker & Docker Compose
- GitHub Actions

## Getting Started

### Prerequisites

- Node.js 18+ or Docker
- MongoDB (if running without Docker)

### Installation

```bash
# Clone repository
git clone <repo-url>
cd project-03-auth-jwt

# Run setup script (PowerShell)
.\scripts\setup.ps1

# Or manually
npm install
cp .env.example .env
# Edit .env with your values
npm run dev
