require("dotenv").config();
const ai = require("./src/services/ai.services");

(async () => {
    try {
        console.log("Starting PDF test...");
        const pdfBuffer = await ai.generateResumePdf({
            resume: "test resume",
            selfDescription: "test desc",
            jobDescription: "test job"
        });
        console.log("PDF Buffer length:", pdfBuffer.length);
        console.log("Test passed!");
    } catch (e) {
        console.error("Test failed:", e);
    }
})();
