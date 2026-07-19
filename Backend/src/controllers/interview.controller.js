const pdfParser = require("pdf-parser");
const interviewReportModel = require("../models/interviewReport");
const generateInterviewReport = require("../services/ai.services");

async function GenerateInterviewReport(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Resume file is required" });
    }

    const { selfDescription, jobDescription } = req.body;
    if (!selfDescription || !jobDescription) {
      return res.status(400).json({ message: "selfDescription and jobDescription are required" });
    }

    const resumeText = await new Promise((resolve, reject) => {
      pdfParser.pdf2json(req.file.buffer, (err, result) => {
        if (err) {
          return reject(err);
        }

        if (!result || !Array.isArray(result.pages)) {
          return reject(new Error('PDF parser returned invalid output')); 
        }

        const pages = result.pages;
        const text = pages
          .map((page) =>
            Array.isArray(page.texts)
              ? page.texts.map((item) => item.text || "").join(" ")
              : ""
          )
          .join(" \n\n");

        resolve(text.trim());
      });
    });

    const interviewbyAI = await generateInterviewReport({
      resume: resumeText,
      selfDescription,
      jobDescription,
    });

    const interviewReport = await interviewReportModel.create({
      user: req.user.id,
      resume: resumeText,
      selfDescription,
      jobDescription,
      ...interviewbyAI,
    });

    return res.status(201).json({
      message: "Interview report generated successfully",
      interviewReport,
    });
  } catch (error) {
    console.error("Interview generation error:", error);
    return res.status(500).json({
      message: "Failed to generate interview report",
      error: typeof error === 'object' ? JSON.stringify(error, Object.getOwnPropertyNames(error)) : String(error),
    });
  }
}

async function InterviewReportbyid(req,res) {

  const { interviewbyid } = req.params;
  const interviewReport = await interviewReportModel.findOne({ _id : interviewbyid, user : req.user.id});
  
  if (!interviewReport) {
    return res.status(404).json({
      message: "Interview Report not found"
    });
  }

  return res.status(200).json({
    message: "Interview Report fetched successfully",
    interviewReport
  });
}

async function getAllTheInteviewReport(req, res) {

  const interviewReports = await interviewReportModel.find({ user: req.user.id }).select("-resume -jobDescription -selfDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan");

  return res.status(200).json({
    message: "Interview Reports fetched successfully",
    interviewReports
  })
}

module.exports = { GenerateInterviewReport, InterviewReportbyid, getAllTheInteviewReport };