const express = require("express");
const route = express.Router();
const authController = require("../controllers/Auth.controller");
const authMiddleware = require("../middleware/auth.middleware");

/**
 * @route Post /api/auth/register
 * @description new user register api
 * @access Public
 */
route.post("/register", authController.register);

/**
 * @route Post /api/auth/login
 * @description old user login api
 * @access Public
 */
route.post("/login", authController.login);

/**
 * @route Get /api/auth/logout
 * @description logout api
 * @access Public
 */
route.get("/logout", authController.logout);

/**
 * @route Get /api/auth/get-me
 * @description get current user api
 * @access Public
 */
route.get("/get-me", authMiddleware.authUser, authController.getMe);

module.exports = route;