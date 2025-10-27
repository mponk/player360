# Player360 API

## Overview

Player360 is a sports player management system designed to help coaches, parents, and athletes track athletic development and performance. The backend API is built with Node.js and Express, providing RESTful endpoints for user authentication and player profile management. The system supports multiple sports (football, wushu, and others) and implements role-based access control for different user types (coach, parent, athlete, admin).

## Recent Changes

**October 27, 2025**: Completed MVP implementation of authentication and player management features
- Created User and Player models with Mongoose schemas
- Implemented JWT-based authentication with registration and login endpoints
- Built role-based authorization middleware
- Added protected player management routes (create, list, get)
- All features tested and server running successfully on port 3000

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Backend Architecture

**Framework**: Express.js running on Node.js
- Simple, middleware-based request handling
- RESTful API design pattern
- Modular route organization separating concerns (health checks, authentication, player management)

**Authentication & Authorization**:
- JWT-based stateless authentication with 7-day token expiration
- Password hashing using bcryptjs with salt rounds for security
- Role-based middleware (`authRequired`) that validates tokens and enforces role permissions
- Supports four user roles: coach, parent, athlete, admin

**Data Layer**:
- MongoDB with Mongoose ODM for schema validation and data modeling
- Two primary data models:
  - **User**: Stores authentication credentials, role information, and optional athlete linkage
  - **Player**: Stores athlete profiles with sport-specific information (position/style, notes, birthdate)
- Unique email constraint on User model to prevent duplicates
- Reference relationship between User and Player via `athleteId` field

**API Endpoints**:
- `GET /health` - System health check endpoint
- `POST /auth/register` - User registration (accepts any role for MVP)
- `POST /auth/login` - User login (returns JWT token)
- `POST /players` - Create new player profile (coach/admin only)
- `GET /players` - List all players (coach/admin only)
- `GET /players/:id` - Get single player details (coach/admin only)

**Security Design**:
- Environment-based configuration via dotenv
- Bearer token authorization header pattern (Authorization: Bearer <token>)
- Password hashing before storage using bcryptjs with salt rounds (never store plain text)
- Role-based route protection via authRequired middleware
- JWT tokens with 7-day expiration
- Note: MVP allows open registration with any role for testing purposes

**Error Handling**:
- Centralized 404 handler for undefined routes
- Try-catch blocks in async routes with appropriate HTTP status codes
- Database connection validation on startup with process exit on failure

## External Dependencies

### Core Runtime
- **Node.js**: JavaScript runtime environment
- **Express.js** (^4.19.2): Web application framework for routing and middleware

### Database
- **MongoDB**: NoSQL document database (connection URI required via environment variable)
- **Mongoose** (^7.8.0): MongoDB object modeling and schema validation

### Authentication & Security
- **jsonwebtoken** (^9.0.2): JWT creation and verification
- **bcryptjs** (^2.4.3): Password hashing and comparison
- **JWT_SECRET**: Environment variable required for token signing/verification

### Middleware & Utilities
- **cors** (^2.8.5): Cross-Origin Resource Sharing support
- **dotenv** (^16.4.5): Environment variable management from .env file

### Environment Variables Required
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token signing
- `PORT`: Server port (defaults to 3000)

### TypeScript Support
- **@types/node**: Type definitions for Node.js (development convenience)