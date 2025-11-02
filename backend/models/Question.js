const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  question: String,
  link: String,
  difficulty: String,
  topic: String,
  subtopic: String,
  companies: [String],
  tags: [String]
});

module.exports = mongoose.model("Question", questionSchema);