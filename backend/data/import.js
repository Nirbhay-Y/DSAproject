const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Question = require("../models/Question");
const questions = require("./questions.json");

dotenv.config({ path: require("path").resolve(__dirname, "../.env") });// this is very important to load environment variables
mongoose.connect(process.env.MONGO_URL);

const importData=async()=>{
    try {
        await Question.deleteMany();
        await Question.insertMany(questions);
        console.log("Data imported successfully");
        process.exit();
    } catch (error) {
    console.error("Import failed:", error);
    process.exit(1);
    }
}

importData();