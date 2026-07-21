const express = require("express");
const route = express.Router();
const authmiddleware = require("../middleware/auth.middleware");
const interviewController = require("../controllers/interview.controller");
const upload = require("../middleware/file.middleware");

/**
 * @route POST /api/interview/
 * @description Generate interview report for authenticated user
 * @access Private
 */
route.post("/", authmiddleware.authUser, upload, interviewController.GenerateInterviewReport);

/**
 * @route GET /api/interview/
 * @description Get all interview reports for authenticated user
 * @access Private
 */
route.get("/", authmiddleware.authUser, interviewController.getAllTheInteviewReport);

/**
 * @route GET /api/interview/report/:interviewbyid
 * @description Get a single interview report by ID
 * @access Private
 */
route.get("/report/:interviewbyid", authmiddleware.authUser, interviewController.InterviewReportbyid);

/**
 * @route GET /api/interview/resume/:interviewReportId
 * @description Generate and download a tailored resume PDF
 * @access Private
 */
route.get("/resume/:interviewReportId", authmiddleware.authUser, interviewController.GenerateResumePdf);

module.exports = route;