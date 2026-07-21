# 🚀 ResumePilot

ResumePilot is a full-stack, AI-powered web application that analyzes resumes and automatically generates personalized technical interview questions, roadmaps, and skill-gap analyses. It features a complete authentication system and allows users to export their customized interview roadmaps as polished PDF documents.

**Developer:** Aryan Yadav

---

## ✨ Features

- **🤖 AI Interview Generation:** Upload a PDF resume and let our Groq AI integration instantly generate a personalized interview roadmap.
- **📊 Match Scores & Skill Gaps:** Get an instant analysis of your strengths, weaknesses, and a percentage match score based on your resume.
- **🗓️ Day-by-Day Roadmap:** Receive a custom, actionable day-by-day plan to prepare for your next technical interview.
- **📄 PDF Export:** Download your generated interview report as a clean, professionally formatted PDF (powered by Puppeteer).
- **🔒 Secure Authentication:** Full JWT-based user authentication (Login/Register) with HTTP-only cookies and bcrypt password hashing.
- **📱 Fully Responsive:** A beautiful, dark-themed UI that works seamlessly across desktops, tablets, and mobile devices.

---

## 🛠️ Tech Stack

**Frontend**
- React 18
- Vite
- SCSS (BEM methodology, Mobile-First Responsive Design)
- React Router DOM
- Axios (for API requests)

**Backend**
- Node.js & Express.js
- MongoDB & Mongoose (with TTL indexes for Token Blacklisting)
- Groq SDK (LLM Integration)
- Puppeteer (PDF Generation)
- JSON Web Tokens (JWT) & Cookie Parser
- PDF-Parse

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/aryan282007/RESUMEPILOT.git
cd RESUMEPILOT
```

### 2. Backend Setup

Open a terminal in the `Backend` directory:
```bash
cd Backend
npm install
```

Create a `.env` file in the `Backend` folder and configure the following variables:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
GROQ_API_KEY=your_groq_api_key
PUPPETEER_EXECUTABLE_PATH=C:/Path/To/Your/chrome.exe # Path to local Chrome/Chromium executable
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal in the `Frontend` directory:
```bash
cd Frontend
npm install
```

Create a `.env` file in the `Frontend` folder (optional, defaults to localhost:3000):
```env
VITE_API_URL=http://localhost:3000/api
```

Start the frontend development server:
```bash
npm run dev
```

### 4. Open the App
Visit `http://localhost:5173` in your browser!

---

## 🏗️ Project Structure

- `Backend/src/controllers`: Logic for authentication and AI interview generation.
- `Backend/src/models`: Mongoose schemas (User, InterviewReport, TokenBlacklist).
- `Backend/src/services`: Groq AI prompts and logic, plus Puppeteer PDF rendering.
- `Frontend/src/features`: Feature-based React architecture (Auth, Interview).
- `Frontend/src/style`: Global SCSS styling tokens and button components.

---

## 🛡️ Production & Security Considerations
- The backend is hardened with global `uncaughtException` and `unhandledRejection` handlers.
- All API endpoints are wrapped in robust `try/catch` blocks.
- Authentication tokens are stored securely in `HTTP-only` cookies with `SameSite=strict`.
- Logouts utilize a MongoDB TTL Token Blacklist to instantly invalidate active sessions.

## 📄 License
ISC

---

**Author:** Aryan Yadav
