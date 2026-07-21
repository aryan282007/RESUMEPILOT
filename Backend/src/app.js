const express = require('express');
const cookieParser = require('cookie-parser');
const authRoute = require("./Routes/authRoute");
const interview = require("./Routes/interviewRoute");
const cors = require("cors");

const app = express();

const ALLOWED_ORIGIN = process.env.FRONTEND_URL || "http://localhost:5173";

app.use(express.json({ limit: "50kb" }));
app.use(cookieParser());
app.use(cors({
  origin: ALLOWED_ORIGIN,
  credentials: true,
}));

app.use("/api/auth", authRoute);
app.use("/api/interview", interview);

// ── Global error handler ──────────────────────────────────────────────────────
// Must be defined AFTER all routes (4-argument signature)
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error("[GlobalError]", err.message);
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    message: err.message || "Internal server error",
  });
});

module.exports = app;