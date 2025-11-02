const express = require("express");
const connectDB = require("./config/db");
const questionRoutes = require("./routes/questionRoutes");
const userRoutes = require("./routes/userRoutes");
const cors = require("cors");
require("dotenv").config();

const app=express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: 'http://localhost:3000', // This is part of the CORS (Cross-Origin Resource Sharing) configuration, which controls which frontend URLs are allowed to make requests to your backend.
}));

connectDB();

app.use(express.json());

app.use("/api/questions",questionRoutes);
app.use("/api/users",userRoutes);

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})