const mongoose = require("mongoose");

const tokenBlackListSchema = new mongoose.Schema({
  token: {
    type: String,
    required: [true, "Token is Not Access"]
  }
}, {
  timestamps: true
});

const tokenBlackListModel = mongoose.model("tokenBlackList", tokenBlackListSchema);

module.exports = tokenBlackListModel;