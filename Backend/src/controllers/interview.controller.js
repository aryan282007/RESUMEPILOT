const pdfParser = require("pdf-parser");
const interviewReportModel = require("../models/interviewReport");
const { generateInterviewReport, generateResumePdf } = require("../services/ai.services");

async function extractResumeText(file) {
  if (!file) return "";

  return new Promise((resolve) => {
    pdfParser.pdf2json(file.buffer, (err, result) => {
      if (err || !result || !Array.isArray(result.pages)) {
        resolve("");
        return;
      }
      const text = result.pages
        .map((page) =>
          Array.isArray(page.texts)
            ? page.texts.map((item) => item.text || "").join(" ")
            : ""
        )
        .join(" \n\n");
      resolve(text.trim());
    });
  });
}

async function GenerateInterviewReport(req, res) {
  try {
    const { selfDescription, jobDescription } = req.body;
    const normalizedSelfDescription = selfDescription?.trim() || "";
    const normalizedJobDescription = jobDescription?.trim() || "";

    if (!normalizedJobDescription) {
      return res.status(400).json({ message: "jobDescription is required" });
    }

    if (!req.file && !normalizedSelfDescription) {
      return res.status(400).json({
        message: "Either a resume file or selfDescription is required",
      });
    }

    const resumeText = await extractResumeText(req.file);

    const interviewbyAI = await generateInterviewReport({
      resume: resumeText,
      selfDescription: normalizedSelfDescription,
      jobDescription: normalizedJobDescription,
    });

    const interviewReport = await interviewReportModel.create({
      user: req.user.id,
      resume: resumeText,
      selfDescription: normalizedSelfDescription,
      jobDescription: normalizedJobDescription,
      ...interviewbyAI,
    });

    return res.status(201).json({
      message: "Interview report generated successfully",
      interviewReport,
    });
  } catch (error) {
    console.error("[Interview] GenerateInterviewReport error:", error.message);
    return res.status(500).json({
      message: "Failed to generate interview report",
      error: error?.message || String(error),
    });
  }
}

async function InterviewReportbyid(req, res) {
  try {
    const { interviewbyid } = req.params;
    const interviewReport = await interviewReportModel.findOne({
      _id: interviewbyid,
      user: req.user.id,
    });

    if (!interviewReport) {
      return res.status(404).json({ message: "Interview report not found" });
    }

    return res.status(200).json({
      message: "Interview report fetched successfully",
      interviewReport,
    });
  } catch (error) {
    console.error("[Interview] InterviewReportbyid error:", error.message);
    return res.status(500).json({ message: "Failed to fetch interview report" });
  }
}

async function getAllTheInteviewReport(req, res) {
  try {
    const interviewReports = await interviewReportModel
      .find({ user: req.user.id })
      .select("-resume -jobDescription -selfDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Interview reports fetched successfully",
      interviewReports,
    });
  } catch (error) {
    console.error("[Interview] getAllTheInteviewReport error:", error.message);
    return res.status(500).json({ message: "Failed to fetch interview reports" });
  }
}

async function GenerateResumePdf(req, res) {
  try {
    const { interviewReportId } = req.params;
    const interviewReport = await interviewReportModel.findOne({
      _id: interviewReportId,
      user: req.user.id,
    });

    if (!interviewReport) {
      return res.status(404).json({ message: "Interview report not found" });
    }

    const pdfBuffer = await generateResumePdf({
      resume: interviewReport.resume,
      selfDescription: interviewReport.selfDescription,
      jobDescription: interviewReport.jobDescription,
    });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="resume_${interviewReportId}.pdf"`
    );
    return res.status(200).send(pdfBuffer);
  } catch (error) {
    console.error("[Interview] GenerateResumePdf error:", error.message);
    return res.status(500).json({
      message: "Failed to generate resume PDF",
      error: error?.message || String(error),
    });
  }
}

module.exports = {
  GenerateInterviewReport,
  InterviewReportbyid,
  getAllTheInteviewReport,
  GenerateResumePdf,
};