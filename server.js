const app = require("./src/app");
const connectDB = require("./src/config/db");

connectDB();

app.listen(3000,(req,res)=>{
  console.log("sever is listening on port 300");
})