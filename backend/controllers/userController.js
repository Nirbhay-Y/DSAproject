const User = require("../models/User");
const bcrypt = require("bcrypt");

const registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const user = new User({ username, email, password });
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: "Registration failed" });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    const token = await user.generateAuthToken(); // ensure this method is implemented in the model

    res.status(201).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        questionlenght: user.solvedQuestion
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Login failed" });
  }
};

const markQuestionSolved = async (req, res) => {
  const { userId, questionId } = req.body;
  try {
    const user = await User.findById(userId);

    if (!user.solvedQuestion.includes(questionId)) {
      user.solvedQuestion.push(questionId);
      await user.save();
    }

    // Populate so frontend gets full question data
    await user.populate("solvedQuestion");

    res.status(200).json({
      solvedQuestions: user.solvedQuestion
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to mark question" });
  }
};

const getUserData = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate("solvedQuestion"); 

    res.status(201).json({
      solvedQuestion: user.solvedQuestion  
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch user data" });
  }
};


module.exports = { registerUser, markQuestionSolved, getUserData, loginUser };