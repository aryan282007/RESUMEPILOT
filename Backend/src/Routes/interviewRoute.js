const express = require("express");
const route = express.Router();
const authmiddleware = require("../middleware/auth.middleware");
const interviewController = require("../controllers/interview.controller");
const upload = require("../middleware/file.middleware");

/**
 * @route Post /api/interview/
 * @description Generate interview report for authenticated user
 * @access Private
 */
route.post("/", authmiddleware.authUser, upload.single("resume"), interviewController.GenerateInterviewReport);

/**
 * @route get /api/report/:interviewbyid
 * @description Generate interview report for authenticated user
 * @access Private
 */
route.get("/report/:interviewbyid", authmiddleware.authUser,  interviewController.InterviewReportbyid);

/**
 * @route Post /api/interview
 * @description Generate interview report for authenticated user
 * @access Private
 */
route.get("/", authmiddleware.authUser, interviewController.getAllTheInteviewReport);


module.exports = route;