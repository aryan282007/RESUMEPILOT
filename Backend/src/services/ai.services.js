const {GoogleGenAI} = require("@google/genai");
const { model } = require("mongoose");

const ai = new GoogleGenAI({
  apiKey : process.env.GOOGLE_API_KEY,
});

async function invokeGeminiAI() {

  const response =await ai.models.generateContent({
  model : "gemini-3.1-flash-lite",
  contents: "Hello Gemini, Explain What Is Interview?"
  })
console.log(response.text);
}

module.exports= invokeGeminiAI;