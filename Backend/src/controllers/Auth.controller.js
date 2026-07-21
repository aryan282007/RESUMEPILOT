const userModel = require("../models/userModal");
const tokenBlackListModel = require("../models/TokenBlackList");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;
const IS_PROD = process.env.NODE_ENV === "production";

/** Builds a signed JWT and writes it as an httpOnly cookie */
function issueToken(res, user) {
  const token = jwt.sign(
    { id: user._id, username: user.username },
    JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: IS_PROD ? "none" : "lax",
    secure: IS_PROD,
    maxAge: 24 * 60 * 60 * 1000, // 1 day in ms
  });

  return token;
}

async function register(req, res) {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "username, email and password are required" });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters" });
    }

    const isUserAlreadyExist = await userModel.findOne({ $or: [{ username }, { email }] });
    if (isUserAlreadyExist) {
      return res.status(400).json({ message: "User already exists with this username or email" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userModel.create({ username, email, password: hashedPassword });

    issueToken(res, user);

    return res.status(201).json({
      message: "User registered successfully",
      user: { id: user._id, username: user.username, email: user.email },
    });
  } catch (error) {
    console.error("[Auth] register error:", error.message);
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ message: messages.join(", ") });
    }
    return res.status(500).json({ message: "Registration failed. Please try again." });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    issueToken(res, user);

    return res.status(200).json({
      message: "User logged in successfully",
      user: { id: user._id, username: user.username, email: user.email },
    });
  } catch (error) {
    console.error("[Auth] login error:", error.message);
    return res.status(500).json({ message: "Login failed. Please try again." });
  }
}

async function logout(req, res) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(400).json({ message: "No active session found" });
    }

    await tokenBlackListModel.create({ token });
    res.clearCookie("token");

    return res.status(200).json({ message: "User logged out successfully" });
  } catch (error) {
    console.error("[Auth] logout error:", error.message);
    return res.status(500).json({ message: "Logout failed. Please try again." });
  }
}

async function getMe(req, res) {
  try {
    const user = await userModel.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({
      message: "Current user",
      user: { id: user._id, username: user.username, email: user.email },
    });
  } catch (error) {
    console.error("[Auth] getMe error:", error.message);
    return res.status(500).json({ message: "Failed to fetch user" });
  }
}

module.exports = { register, login, logout, getMe };