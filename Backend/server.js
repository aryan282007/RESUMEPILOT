const app = require("./src/app");
const connectDB = require("./src/config/db");
const invokeGeminiAI = require("./src/services/ai.services.js")
connectDB();

invokeGeminiAI();

app.listen(3000,(req,res)=>{
  console.log("sever is listening on port 300");
})