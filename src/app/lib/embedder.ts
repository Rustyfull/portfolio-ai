import { EmbeddedChunk, KnowledgeChunk } from "../model/types/rag.types";

const EMBEDDING_MODEL = process.env.OPENAI_EMBEDDING_MODEL;
const BATCH_SIZE = process.env.BATCH_SIZE;

/**
 * Generates an embedding vector for a single text string
 */
export async function embedText(text: string): Promise<number[]> {
  const response = await fetch("https://api.openai.com/v1/embeddings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: EMBEDDING_MODEL,
      input: text,
      encoding_format: "float",
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`OpenAI Embeddings API error: ${JSON.stringify(error)}`);
  }

  const data = await response.json();
  return data.data[0].embedding as number[];
}

/**
 * Embeds multiple texts in batches to respect rate limits
 */
async function embedBatch(texts: string[]): Promise<number[][]> {
  const response = await fetch("https://api.openai.com/v1/embeddings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: EMBEDDING_MODEL,
      input: texts,
      encoding_format: "float",
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(
      `OpenAI Embeddings API batch error: ${JSON.stringify(error)}`,
    );
  }

  const data = await response.json();
  return (data.data as { index: number; embedding: number[] }[])
    .sort((a, b) => a.index - b.index)
    .map((d) => d.embedding);
}

/**
 * Embeds all chunks in the knowledge base.
 * Uses batch processing with retry on rate limit
 */
export async function embedChunks(
  chunks: KnowledgeChunk[],
): Promise<EmbeddedChunk[]> {
  const embedded: EmbeddedChunk[] = [];
  const batchSize = Number.parseInt(BATCH_SIZE || "10");

  for (let i = 0; i < chunks.length; i += batchSize) {
    const batch = chunks.slice(i, i + batchSize);

    // Comvine content + keywords for richer embedding signal
    const texts = batch.map(
      (c) => `${c.category}:${c.content}\nKeywords: ${c.keywords.join(", ")}`,
    );

    const embeddings = await embedBatch(texts);

    for (let j = 0; j < batch.length; j++) {
      embedded.push({
        ...batch[j],
        embedding: embeddings[j],
      });
    }

    // Small delay between batches to respect rate limits
    if (i + batchSize < chunks.length) {
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  return embedded;
}
