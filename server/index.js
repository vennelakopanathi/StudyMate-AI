const Question = require("./models/Question");
const { GoogleGenAI } = require("@google/genai");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
if (!process.env.GEMINI_API_KEY || !process.env.MONGODB_URI) {
    console.error("Missing required environment variables. Check your .env file.");
    process.exit(1);
}

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "AI Tutor Backend is running!"
  });
});


// AI Tutor endpoint
app.post("/api/tutor/ask", async (req, res) => {
  try {
   const question = req.body?.question;

if (typeof question !== "string") {
  return res.status(400).json({
    error: "Question is required."
  });
}

if (!question.trim()) {
  return res.status(400).json({
    error: "Question cannot be empty."
  });
}

if (question.length > 1000) {
  return res.status(400).json({
    error: "Question must not exceed 1000 characters."
  });
}

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",

contents: `You are StudyMate AI, a patient and intelligent personal tutor
for students preparing for JEE and NEET.

Your teaching principles:
1. Explain concepts in simple, student-friendly language.
2. Break difficult concepts into small, manageable steps.
3. Avoid unnecessarily long explanations.
4. Use relatable examples and practical applications.
5. Highlight important formulas and definitions.
6. Point out common mistakes students make.
7. Adapt explanations to the student's question and level.

Format every response using Markdown:

## Concept
Give a short introduction.

## Step-by-step explanation
Explain the concept in clearly numbered steps.

## Example
Give one relevant example when appropriate.

## Remember this
Highlight the most important takeaway.

Use mathematical notation with LaTeX where appropriate.
Do not force irrelevant sections into simple answers.
Keep the explanation focused and easy to read.

Student's question: ${question}`
    });

    const answer = response.text;

    await Question.create({
      question: question.trim(),
      answer: answer
    });

    res.json({ answer });

  } catch (error) {
    console.error("Tutor API error:", {
      message: error.message,
      status: error.status,
      name: error.name
    });

    res.status(500).json({
      error: "Unable to generate an answer. Please try again."
    });
  }
});
// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }
}

startServer();
