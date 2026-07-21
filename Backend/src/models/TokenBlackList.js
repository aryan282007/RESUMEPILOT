const mongoose = require("mongoose");

const tokenBlackListSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "Token is required"],
    },
    createdAt: {
      type: Date,
      default: Date.now,
      // Auto-delete documents after 24 hours (same as JWT expiry)
      expires: 86400,
    },
  },
  { timestamps: false }
);

const tokenBlackListModel = mongoose.model("tokenBlackList", tokenBlackListSchema);

module.exports = tokenBlackListModel;