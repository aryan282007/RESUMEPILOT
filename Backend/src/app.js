const express = require('express');
const cookieParser = require('cookie-parser');
const authRoute = require("./Routes/authRoute");
const interview = require("./Routes/interviewRoute");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))

app.use("/api/auth", authRoute);
app.use("/api/interview", interview);

module.exports=app;