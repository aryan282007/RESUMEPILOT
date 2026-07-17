# ResumePilot

ResumePilot is a full-stack resume web application with authentication and user account support.

**Developer:** Aryan Yadav

## Project structure

- `Backend/` — Node.js + Express server, MongoDB integration, authentication routes
- `Frontend/` — React + Vite client, login/register pages, routing, SCSS styling

## Features

- User registration and login
- JWT-based authentication
- MongoDB user storage
- React client with routing and form handling
- API integration between frontend and backend

## Setup

### Backend

1. Open a terminal in `Backend`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `Backend` folder with:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend

1. Open a terminal in `Frontend`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend server:
   ```bash
   npm run dev
   ```
4. Open the Vite URL shown in the terminal, typically `http://localhost:5173`

## Running the app

1. Start the backend server first.
2. Start the frontend server.
3. Use the login/register UI to interact with the application.

## Notes

- Ensure the backend API URL used by the frontend matches your actual backend host.
- If you rename backend routes or update environment settings, keep both sides aligned.
- The frontend uses React Router for routing and the backend uses Express routes under `/api/auth`.

## License

ISC
