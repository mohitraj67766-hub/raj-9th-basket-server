// server/models/adminUser.model.js
const mongoose = require("mongoose");

const adminUserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // PLAIN TEXT
  updatedAt: { type: Date, default: Date.now },
});

adminUserSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model("AdminUser", adminUserSchema);
