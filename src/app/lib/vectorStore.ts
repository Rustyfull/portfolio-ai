import { EmbeddedChunk, RetrievedChunk } from "../model/types/rag.types";

/**
 * Computes cosine similarity between two vectors.
 * Returns a value between -1 and 1 (1 = identical direction).
 */
function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) {
    throw new Error("Vectors must have the same dimension");
  }

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  const magnitude = Math.sqrt(normA) * Math.sqrt(normB);
  if (magnitude === 0) return 0;

  return dotProduct / magnitude;
}

/**
 * In-memory vector store.
 * Stores embedded chunks and performs cosine similarity search.
 *
 * For production: replace with Pinecone, Supabase pgvector, Weaviate, etc.
 */
export class VectorStore {
  private store: EmbeddedChunk[] = [];

  /**
   * Add chunks to the store. Replaces any existing chunk with the same id.
   */
  upsert(chunks: EmbeddedChunk[]): void {
    const existingIds = new Set(this.store.map((c) => c.id));

    for (const chunk of chunks) {
      if (existingIds.has(chunk.id)) {
        const idx = this.store.findIndex((c) => c.id === chunk.id);
        this.store[idx] = chunk;
      } else {
        this.store.push(chunk);
      }
    }
  }

  /**
   * Similarity search: returns top-K chunks above threshold.
   * @param queryEmbedding - embedding vector of the user query
   * @param topK - number of results to return
   * @param threshold - minimum cosine similarity score (0-1)
   * @param filterCategory - optional category filter
   */
  similaritySearch(
    queryEmbedding: number[],
    topK: number = 4,
    threshold: number = 0.3,
    filterCategory?: string
  ): RetrievedChunk[] {
    let candidates = this.store;

    if (filterCategory) {
      candidates = candidates.filter((c) => c.category === filterCategory);
    }

    const scored: RetrievedChunk[] = candidates
      .map((chunk) => ({
        ...chunk,
        score: cosineSimilarity(queryEmbedding, chunk.embedding),
      }))
      .filter((c) => c.score >= threshold)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);

    return scored;
  }

  /**
   * Maximal Marginal Relevance (MMR) search.
   * Balances relevance with diversity to avoid redundant chunks.
   * @param lambda - 1.0 = pure relevance, 0.0 = pure diversity
   */
  mmrSearch(
    queryEmbedding: number[],
    topK: number = 4,
    threshold: number = 0.3,
    lambda: number = 0.7
  ): RetrievedChunk[] {
    const candidates = this.store
      .map((chunk) => ({
        ...chunk,
        score: cosineSimilarity(queryEmbedding, chunk.embedding),
      }))
      .filter((c) => c.score >= threshold)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK * 3); // Over-fetch for MMR

    if (candidates.length === 0) return [];

    const selected: RetrievedChunk[] = [candidates[0]];
    const remaining = candidates.slice(1);

    while (selected.length < topK && remaining.length > 0) {
      let bestScore = -Infinity;
      let bestIdx = 0;

      for (let i = 0; i < remaining.length; i++) {
        const relevance = remaining[i].score;

        // Max similarity with already-selected chunks (redundancy penalty)
        const maxRedundancy = Math.max(
          ...selected.map((s) =>
            cosineSimilarity(remaining[i].embedding, s.embedding)
          )
        );

        const mmrScore = lambda * relevance - (1 - lambda) * maxRedundancy;

        if (mmrScore > bestScore) {
          bestScore = mmrScore;
          bestIdx = i;
        }
      }

      selected.push({ ...remaining[bestIdx], score: bestScore });
      remaining.splice(bestIdx, 1);
    }

    return selected;
  }

  get size(): number {
    return this.store.length;
  }

  clear(): void {
    this.store = [];
  }
}

// Singleton instance (shared across the app)
export const vectorStore = new VectorStore();