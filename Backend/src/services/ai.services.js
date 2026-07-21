const Groq = require("groq-sdk");

// Initialize the Groq SDK using the environment variable
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});


function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Reverse HTML entity encoding that the AI may apply when embedding HTML in JSON
function unescapeHtml(html) {
  return String(html)
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function buildFallbackResumeHtml(value) {
  const safeValue = escapeHtml(value ?? "");
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>
      body { font-family: Arial, sans-serif; padding: 24px; color: #111827; line-height: 1.5; }
      h1 { margin-bottom: 8px; }
      pre { white-space: pre-wrap; background: #f3f4f6; padding: 16px; border-radius: 8px; }
    </style>
  </head>
  <body>
    <h1>Resume Preview</h1>
    <p>The AI response did not contain structured HTML, so a fallback version was generated.</p>
    <pre>${safeValue}</pre>
  </body>
</html>`;
}

function extractResumeHtml(payload) {
  if (typeof payload === "string") {
    const trimmed = payload.trim();
    if (!trimmed) {
      return "";
    }

    const fencedMatch = trimmed.match(/```(?:html)?\s*([\s\S]*?)```/i);
    if (fencedMatch?.[1]) {
      return unescapeHtml(fencedMatch[1].trim());
    }

    if (/<html[\s\S]*<\/html>/i.test(trimmed)) {
      return unescapeHtml(trimmed);
    }

    // Check if the string looks like entity-escaped HTML (e.g. &lt;html&gt;)
    const unescaped = unescapeHtml(trimmed);
    if (/<html[\s\S]*<\/html>/i.test(unescaped)) {
      return unescaped;
    }

    try {
      return extractResumeHtml(JSON.parse(trimmed));
    } catch {
      return buildFallbackResumeHtml(trimmed);
    }
  }

  if (Array.isArray(payload)) {
    for (const item of payload) {
      const html = extractResumeHtml(item);
      if (html) {
        return html;
      }
    }
    return "";
  }

  if (!payload || typeof payload !== "object") {
    return "";
  }

  if (typeof payload.html === "string" && payload.html.trim()) {
    return unescapeHtml(payload.html.trim());
  }

  if (typeof payload.resumeHtml === "string" && payload.resumeHtml.trim()) {
    return unescapeHtml(payload.resumeHtml.trim());
  }

  if (typeof payload.resume === "string" && payload.resume.trim()) {
    return unescapeHtml(payload.resume.trim());
  }

  if (payload.resume && typeof payload.resume === "object") {
    const nestedHtml = extractResumeHtml(payload.resume);
    if (nestedHtml) {
      return nestedHtml;
    }
  }

  // Handle the case where the AI echoes the JSON Schema and buries the HTML under properties.html.value
  if (typeof payload.properties?.html?.value === "string" && payload.properties.html.value.trim()) {
    return unescapeHtml(payload.properties.html.value.trim());
  }

  if (payload.response && typeof payload.response === "object") {
    const nestedHtml = extractResumeHtml(payload.response);
    if (nestedHtml) {
      return nestedHtml;
    }
  }

  if (payload.content) {
    const nestedHtml = extractResumeHtml(payload.content);
    if (nestedHtml) {
      return nestedHtml;
    }
  }

  if (payload.choices?.[0]?.message?.content) {
    const nestedHtml = extractResumeHtml(payload.choices[0].message.content);
    if (nestedHtml) {
      return nestedHtml;
    }
  }

  if (payload.message?.content) {
    const nestedHtml = extractResumeHtml(payload.message.content);
    if (nestedHtml) {
      return nestedHtml;
    }
  }

  return buildFallbackResumeHtml(JSON.stringify(payload, null, 2));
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
    return resultJson;

  } catch (error) {
    console.error("Failed to generate interview report:", error);
    throw error;
  }
}

async function generateResumePdf({ resume, selfDescription, jobDescription }) {
  const prompt = `Generate a tailored, professional resume for a candidate with the following details:
Resume: ${resume}
Self Description: ${selfDescription}
Job Description: ${jobDescription}

You MUST follow these strict formatting rules:
1. The output MUST be a complete, self-contained HTML document starting with <!DOCTYPE html>.
2. You MUST use the following exact CSS block in the <head> of the document. DO NOT add your own custom CSS colors or fonts:
<style>
  body { font-family: 'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 0; color: #111827; line-height: 1.6; margin: 0; background-color: #ffffff; }
  h1 { color: #1e3a8a; border-bottom: 2px solid #3b82f6; padding-bottom: 8px; margin-bottom: 16px; font-size: 28px; font-weight: 700; }
  h2 { color: #2563eb; font-size: 18px; margin-top: 24px; margin-bottom: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
  h3 { color: #1f2937; font-size: 16px; margin-bottom: 4px; font-weight: 600; }
  p { font-size: 14px; margin-bottom: 12px; color: #374151; }
  ul { padding-left: 18px; margin-bottom: 16px; }
  li { font-size: 14px; margin-bottom: 6px; color: #4b5563; }
  .header-info { margin-bottom: 24px; font-size: 14px; color: #6b7280; display: flex; flex-wrap: wrap; gap: 16px; }
  .job-meta { font-size: 13px; color: #6b7280; font-style: italic; margin-bottom: 8px; }
</style>
3. Use structural tags like <h1> for the candidate's name, <h2> for sections (Experience, Education, Skills), and <h3> for job titles.
4. Ensure the content is highly ATS-friendly, professional, and specifically tailored to the Job Description.

You MUST respond with ONLY a JSON object in this exact format (no other keys, no schema, no explanation):
{"html": "<the complete HTML document string goes here>"}
`;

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

    let parsedContent;
    try {
      parsedContent = typeof rawContent === "string" ? JSON.parse(rawContent) : rawContent;
    } catch {
      parsedContent = rawContent;
    }

    const html = extractResumeHtml(parsedContent);
    if (!html) {
      throw new Error("AI response did not include resume HTML");
    }

    return html;
  } catch (error) {
    console.error("Failed to generate resume HTML:", error);
    throw error;
  }
}

module.exports = {
  generateInterviewReport,
  generateResumePdf,
  extractResumeHtml,
};