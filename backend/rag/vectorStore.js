import dotenv from "dotenv";
dotenv.config();

import { Pinecone } from "@pinecone-database/pinecone";

const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

console.log(
  "Pinecone API Key:",
  process.env.PINECONE_API_KEY ? "Loaded ✅" : "Missing ❌",
);

export const index = pc.index("knowledge-base");
