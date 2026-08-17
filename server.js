const express = require("express");
const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

app.post("/api/ask", async (req, res) => {
    try {
        const { topic } = req.body;

        if (!topic) {
            return res.status(400).json({
                error: "Please enter a topic"
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: `You are an AI Learning Assistant for students.

Explain this topic: ${topic}

Give the answer in exactly these sections:

1. Simple Explanation
2. Key Concepts
3. Practical Example
4. Practice Questions

Keep everything simple and beginner-friendly.
Give 2-3 practice questions.`
        });

        res.json({
            answer: response.text
        });

    } catch (error) {
        console.error("Gemini Error:", error);

        res.status(500).json({
            error: error.message || "Something went wrong while generating the answer."
        });
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});