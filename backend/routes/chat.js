import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";

import { createEmbedding } from "../rag/embeddings.js";
import { retrieveDocs } from "../rag/retrieveDocs.js";
import { runTool } from "../mcp/toolRouter.js"; // your tools wrapper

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

    // 3️⃣ Check if message should trigger a tool
    let toolResult = null;
    if (message.toLowerCase().includes("icebreaker")) {
      toolResult = runTool("icebreaker", ["music"]); // Example: replace with user interest
    } else if (message.toLowerCase().includes("compatibility")) {
      toolResult = runTool("compatibility", [25, 27]); // Example: replace with real ages
    } else if (message.toLowerCase().includes("date idea")) {
      toolResult = runTool("dateIdea", ["food"]); // Example: replace with user preference
    }

    // 4️⃣ create context including KB docs and tool result
    const context = [docs.join("\n"), toolResult].filter(Boolean).join("\n");

    // 5️⃣ ask AI with context
    const response = await openai.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `Use this knowledge base to answer:\n${context}`,
        },
        { role: "user", content: message },
      ],
    });

    const aiReply = response.choices[0].message.content;
    console.log("AI response:", aiReply);
    console.log("✅ AI request successful");

    res.json({ answer: aiReply });
  } catch (error) {
    console.log("❌ AI Error:", error);
    res.status(500).json({ error: "AI request failed" });
  }
});

export default router;
