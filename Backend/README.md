# ResumePilot Backend

This backend is built with Node.js, Express, and MongoDB for authentication and resume API support.

## Features
- User registration and login endpoints
- JWT-based authentication with HTTP-only cookies
- MongoDB integration using Mongoose
- Environment-based configuration with dotenv

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the `Backend` folder with:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```
3. Start the backend server:
   ```bash
   npm run dev
   ```

## API Endpoints
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/logout`
- `GET /api/auth/get-me`

## Project Structure
- `server.js` - app entry point
- `src/app.js` - Express app configuration
- `src/config/db.js` - database connection setup
- `src/controllers/Auth.controller.js` - authentication controller
- `src/models/userModal.js` - user schema model
- `src/middleware/auth.middleware.js` - auth middleware
- `src/models/TokenBlackList.js` - token blacklisting model

## Notes
- Make sure MongoDB is running and your `.env` values are correct.
- Update routes or controllers as needed to support frontend integration.

## License
ISC
