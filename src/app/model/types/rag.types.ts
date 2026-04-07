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

export interface RAGSource {
  id: string;
  category: string;
  score: number;
  contentPreview: string;
}
 
export interface RAGMessage {
  role: "user" | "assistant";
  content: string;
  sources?: RAGSource[];
  tokensUsed?: number;
  timestamp: Date;
}
 
export interface UseRAGOptions {
  topK?: number;
  similarityThreshold?: number;
}