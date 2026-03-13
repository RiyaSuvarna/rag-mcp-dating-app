import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";

import { createEmbedding } from "../rag/embeddings.js";
import { retrieveDocs } from "../rag/retrieveDocs.js";

dotenv.config();

const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    console.log("User message:", message);

    // 1️⃣ create embedding
    const embedding = await createEmbedding(message);
    console.log("✅ Embedding created");

    // 2️⃣ search vector DB
    const docs = await retrieveDocs(embedding);
    console.log("✅ Retrieved docs:", docs);

    // 3️⃣ create context
    const context = docs.join("\n");

    // 4️⃣ ask AI with context
    const response = await openai.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `Use this knowledge base to answer:\n${context}`,
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    const aiReply = response.choices[0].message.content;

    console.log("AI response:", aiReply);
    console.log("✅ AI request successful");

    res.json({
      answer: aiReply,
    });
  } catch (error) {
    console.log("❌ AI Error:", error);
    res.status(500).json({ error: "AI request failed" });
  }
});

export default router;
