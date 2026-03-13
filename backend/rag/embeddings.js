import { HfInference } from "@huggingface/inference";
import dotenv from "dotenv";
dotenv.config();

console.log("HF KEY:", process.env.HF_API_KEY ? "Loaded ✅" : "Missing ❌");

const hf = new HfInference(process.env.HF_API_KEY);

export async function createEmbedding(text) {
  console.log("📌 createEmbedding called with text:", text);

  const embedding = await hf.featureExtraction({
    model: "sentence-transformers/all-MiniLM-L6-v2",
    inputs: text,
  });

  console.log("✅ Embedding created");

  return embedding;
}
