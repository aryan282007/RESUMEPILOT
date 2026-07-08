const userModel = require("../models/userModal");
const tokenBlackListModel = require("../models/TokenBlackList");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret";

async function register(req, res) {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      message: "username, email and password are required"
    });
  }

  const isUserAlreadyExist = await userModel.findOne({
    $or: [{ username }, { email }]
  });

  if (isUserAlreadyExist) {
    return res.status(400).json({
      message: "user already exists with this username or email"
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    username,
    email,
    password: hashedPassword
  });

  const token = jwt.sign(
    { id: user._id, username: user.username },
    JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.cookie("token", token, { httpOnly: true });

  return res.status(201).json({
    message: "User Register Successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email
    }
  });
}

async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "email and password are required"
    });
  }

  const user = await userModel.findOne({ email });

  if (!user) {
    return res.status(400).json({
      message: "Invalid username and password"
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return res.status(400).json({
      message: "Invalid password and email"
    });
  }

  const token = jwt.sign(
    { id: user._id, username: user.username },
    JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.cookie("token", token, { httpOnly: true });

  return res.status(201).json({
    message: "User Logged In Successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email
    }
  });
}

async function logout(req, res) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(400).json({
      message: "User is Not Login"
    });
  }

  await tokenBlackListModel.create({ token });

  res.clearCookie("token");

  return res.status(200).json({
    message: "User Logged Out Successfully"
  });
}

async function getMe(req, res) {
  const user = await userModel.findById(req.user.id);
  return res.status(200).json({
    message: "Current User",
    user: {
      id: user._id,
      username: user.username,
      email: user.email
    }
  });
}

module.exports = { register, login, logout, getMe };