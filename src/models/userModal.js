const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: [true, "User Name Should Be Unique"],
    required: true
  },
  email: {
    type: String,
    unique: [true, "User email Should Be Unique"],
    required: true
  },
  password: {
    type: String,
    required: true
  }
});

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;