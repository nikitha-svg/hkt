const mongoose = require("mongoose");

const IncidentSchema = new mongoose.Schema({
  type: String,
  severity: String,
  location: String,
  description: String
});

module.exports = mongoose.model("Incident", IncidentSchema);