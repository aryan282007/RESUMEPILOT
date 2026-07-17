// const Groq = require("groq-sdk");

// // Initialize the SDK
// const groq = new Groq({
//   apiKey: process.env.GROQ_API_KEY, 
// });

// async function testConnection() {
//   try {
//     console.log("Sending request to Groq...");
    
//     const response = await groq.chat.completions.create({
//       model: "llama-3.3-70b-versatile", // One of the smartest and fastest free models
//       messages: [
//         {
//           role: "user",
//           content: "Hello, are you working? Please reply in one short sentence.",
//         },
//       ],
//     });

//     console.log("SUCCESS! Response:");
//     console.log(response.choices[0].message.content);

//   } catch (error) {
//     console.error("FAILED. Error message:", error.message);
//   }
// }

//  module.exports=testConnection;