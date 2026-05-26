const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  role: String,
  location: String
});

module.exports = mongoose.model("User", UserSchema);