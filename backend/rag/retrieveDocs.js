import { index } from "./vectorStore.js";

export async function retrieveDocs(queryEmbedding) {
  console.log("📌 Searching Pinecone vector DB...");

  const results = await index.query({
    vector: queryEmbedding,
    topK: 3,
    includeMetadata: true,
  });

  console.log("✅ Pinecone results found:", results.matches.length);

  return results.matches.map((m) => m.metadata.text);
}
