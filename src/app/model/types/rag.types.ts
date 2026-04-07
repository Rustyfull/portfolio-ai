export interface KnowledgeChunk {
  id: string;
  category: string;
  content: string;
  keywords: string[];
}

export interface EmbeddedChunk extends KnowledgeChunk {
  embedding: number[];
}

export interface RetrievedChunk extends EmbeddedChunk {
  score: number;
}

export interface RAGConfig {
  topK: number;
  similarityThreshold: number;
  model: string;
  embeddingModel: string;
}

export interface RAGResult {
  answer: string;
  sources: RetrievedChunk[];
  tokensUsed?: number;
}
 

export interface ChunkingOptions{
    maxChunkSize?:number;
    overlap?:number;
}