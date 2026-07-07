# ResumePilot

ResumePilot is a Node.js and Express backend for managing authentication and resume-related API functionality.

## Features
- User registration and login endpoints
- JWT-based authentication with HTTP-only cookies
- MongoDB integration using Mongoose
- Environment-based configuration with dotenv

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file and add your environment values:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## API Endpoints
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/logout`
- `GET /api/auth/get-me`

## Project Structure
- `server.js` - Starts the application
- `src/app.js` - Express app configuration
- `src/config/db.js` - MongoDB connection setup
- `src/controllers/Auth.controller.js` - Authentication logic
- `src/models/userModal.js` - User model

## License
ISC
