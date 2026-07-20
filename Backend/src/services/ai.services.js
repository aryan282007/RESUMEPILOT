const Groq = require("groq-sdk");
const puppeteer = require("puppeteer");

// Initialize the Groq SDK using the environment variable
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function generatePdfFromHtml(html) {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });
    return await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "12mm", right: "12mm", bottom: "12mm", left: "12mm" },
    });
  } finally {
    await browser.close();
  }
}

// This is the JSON Schema to enforce structural formatting
const interviewReportSchema = {
  "type": "object",
  "properties": {
    "matchScore": {
      "type": "number",
      "description": "A score between 0 and 100 indicating how well the candidate's profile matches the job description"
    },
    "technicalQuestions": {
      "type": "array",
      "description": "Technical questions that can be asked in the interview along with their intention and how to answer them",
      "items": {
        "type": "object",
        "properties": {
          "question": {
            "type": "string",
            "description": "The technical question that can be asked in the interview"
          },
          "intention": {
            "type": "string",
            "description": "The intention of interviewer behind asking this question"
          },
          "answer": {
            "type": "string",
            "description": "How to answer this question, what points to cover, what approach to take etc."
          }
        },
        "required": ["question", "intention", "answer"]
      }
    },
    "behavioralQuestions": {
      "type": "array",
      "description": "Behavioral questions that can be asked in the interview along with their intention and how to answer them",
      "items": {
        "type": "object",
        "properties": {
          "question": {
            "type": "string",
            "description": "The behavioral question that can be asked in the interview"
          },
          "intention": {
            "type": "string",
            "description": "The intention of interviewer behind asking this question"
          },
          "answer": {
            "type": "string",
            "description": "How to answer this question, what points to cover, what approach to take etc."
          }
        },
        "required": ["question", "intention", "answer"]
      }
    },
    "skillGaps": {
      "type": "array",
      "description": "List of skill gaps in the candidate's profile along with their severity",
      "items": {
        "type": "object",
        "properties": {
          "skill": {
            "type": "string",
            "description": "The skill which the candidate is lacking"
          },
          "severity": {
            "type": "string",
            "enum": ["low", "medium", "high"],
            "description": "The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances"
          }
        },
        "required": ["skill", "severity"]
      }
    },
    "preparationPlan": {
      "type": "array",
      "description": "A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively",
      "items": {
        "type": "object",
        "properties": {
          "day": {
            "type": "number",
            "description": "The day number in the preparation plan, starting from 1"
          },
          "focus": {
            "type": "string",
            "description": "The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc."
          },
          "tasks": {
            "type": "array",
            "description": "List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video etc.",
            "items": {
              "type": "string"
            }
          }
        },
        "required": ["day", "focus", "tasks"]
      }
    },
    "title": {
      "type": "string",
      "description": "The title of the job for which the interview report is generated"
    }
  },
  "required": [
    "matchScore",
    "technicalQuestions",
    "behavioralQuestions",
    "skillGaps",
    "preparationPlan",
    "title"
  ]
};

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
  // We feed the schema string directly into the prompt so Llama knows the layout rules
  const prompt = `Generate an interview report for a candidate with the following details:
Resume: ${resume}
Self Description: ${selfDescription}
Job Description: ${jobDescription}

You MUST output your response as a single valid JSON object that strictly adheres to this exact schema layout:
${JSON.stringify(interviewReportSchema, null, 2)}`;

  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { 
          role: "system", 
          content: "You are a professional hiring manager and technical recruiter. You only speak in pure, valid JSON objects matching the user's requested schema structure. Do not include markdown formatting tags like \`\`\`json." 
        },
        { 
          role: "user", 
          content: prompt 
        }
      ],
      temperature: 0.2,
      // Forces Groq to mathematically guarantee a parseable JSON structural output
      response_format: { type: "json_object" }, 
    });

    // Extract content safely from the Groq message envelope
    const rawContent = response?.choices?.[0]?.message?.content;
    if (!rawContent) {
      throw new Error("AI response contained no content");
    }

    const resultJson = typeof rawContent === 'string' ? JSON.parse(rawContent) : rawContent;

    console.log("Successfully generated interview report JSON!");
    console.log(resultJson);
    return resultJson;

  } catch (error) {
    console.error("Failed to generate interview report:", error);
    throw error;
  }
}

async function generateResumePdf({ resume, selfDescription, jobDescription }) {
  const resumePdfSchema = {
    type: "object",
    properties: {
      html: {
        type: "string",
        description: "The HTML content of the resume which can be converted to PDF using puppeteer",
      },
    },
    required: ["html"],
  };

  const prompt = `Generate a tailored resume for a candidate with the following details:
Resume: ${resume}
Self Description: ${selfDescription}
Job Description: ${jobDescription}

The resume should be tailored for the given job description and should highlight the candidate's strengths and relevant experience. The HTML content should be well-formatted and structured, easy to read, and visually appealing.
The content should not sound like it was generated by AI and should feel as close as possible to a real human-written resume.
You can use simple colors or different font styles, but the design should remain simple and professional.
The content should be ATS friendly and easy for ATS systems to parse without losing important information.
The resume should ideally be 1-2 pages long when converted to PDF. Focus on quality rather than quantity and include the most relevant information for the job.

You MUST output your response as a single valid JSON object that strictly adheres to this exact schema layout:
${JSON.stringify(resumePdfSchema, null, 2)}`;

  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: "You are an expert technical recruiter and web developer. You only speak in pure, valid JSON objects. Do not include markdown formatting tags like ```json or ```html.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.2,
      response_format: { type: "json_object" },
    });

    const rawContent = response?.choices?.[0]?.message?.content;
    if (!rawContent) {
      throw new Error("AI response contained no content");
    }

    const jsonContent = typeof rawContent === "string" ? JSON.parse(rawContent) : rawContent;
    if (!jsonContent?.html) {
      throw new Error("AI response did not include resume HTML");
    }

    return await generatePdfFromHtml(jsonContent.html);
  } catch (error) {
    console.error("Failed to generate resume PDF:", error);
    throw error;
  }
}

module.exports = {
  generateInterviewReport,
  generateResumePdf,
};