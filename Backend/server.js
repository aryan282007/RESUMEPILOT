const app = require("./src/app");
const connectDB = require("./src/config/db");
const { fakeResume,fakeJobDescription,fakeSelfDescription} = require("./src/services/temp.js");
const generateInterviewReport = require("./src/services/ai.services.js");

connectDB();

 generateInterviewReport(fakeResume,fakeJobDescription,fakeSelfDescription);


app.listen(3000,(req,res)=>{
  console.log("sever is listening on port 300");
})