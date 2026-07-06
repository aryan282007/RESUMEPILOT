# ResumePilot

ResumePilot is a simple Node.js and Express application for managing resume-related backend functionality.

## Features
- Express server setup
- MongoDB connection through Mongoose
- Environment-based configuration with dotenv

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file and add your MongoDB connection string:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   ```
3. Start the server:
   ```bash
   node server.js
   ```

## Project Structure
- `server.js` - Starts the application
- `src/app.js` - Express app configuration
- `src/config/db.js` - MongoDB connection setup

## License
ISC
