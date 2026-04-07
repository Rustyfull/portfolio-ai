import { RAGConfig, RetrievedChunk, RAGResult } from "../model/types/rag.types";
import { chunkKnowledgeBase } from "./chunker";
import { embedChunks, embedText } from "./embedder";
import { knowledgeBase } from "./knowledge-base";
import { vectorStore } from "./vectorStore";

const DEFAULT_CONFIG: RAGConfig = {
  topK: 4,
  similarityThreshold: 0.3,
  model: "gpt-4o",
  embeddingModel: "text-embedding-3-small",
};

let isInitialized = false;
let isInitializing = false;

/**
 * Initialisierung der RAG-Pipeline:
 * 1. Chunking der Wissensdatenbank
 * 2. Erstellung der Embeddings für alle Chunks
 * 3. Laden in den Vector Store
 */
export async function initRAG(): Promise<void> {
  if (isInitialized || isInitializing) return;
  isInitializing = true;

  console.log("[RAG] Erstelle Chunks aus der Wissensdatenbank...");
  const chunks = chunkKnowledgeBase(knowledgeBase, {
    maxChunkSize: 600,
    overlap: 80,
  });
  console.log(`[RAG] ${chunks.length} Chunks aus ${knowledgeBase.length} Dokumenten erstellt`);

  console.log("[RAG] Generiere Embeddings...");
  const embedded = await embedChunks(chunks);
  console.log(`[RAG] ${embedded.length} Chunks erfolgreich eingebettet`);

  vectorStore.upsert(embedded);
  console.log(`[RAG] Vector Store bereit (${vectorStore.size} Vektoren)`);

  isInitialized = true;
  isInitializing = false;
}

/**
 * Abruf der relevantesten Chunks für eine Suchanfrage.
 */
export async function retrieve(
  query: string,
  config: Partial<RAGConfig> = {}
): Promise<RetrievedChunk[]> {
  const { topK, similarityThreshold } = { ...DEFAULT_CONFIG, ...config };

  if (!isInitialized) await initRAG();

  const queryEmbedding = await embedText(query);

  // MMR (Maximal Marginal Relevance) für Balance zwischen Relevanz und Diversität
  const results = vectorStore.mmrSearch(
    queryEmbedding,
    topK,
    similarityThreshold,
    0.7 // Lambda: 0.7 bevorzugt Relevanz, 0.3 bestraft Redundanz
  );

  return results;
}

/**
 * Erstellt den Kontext-String aus den abgerufenen Chunks.
 */
function buildContext(chunks: RetrievedChunk[]): string {
  return chunks
    .map(
      (c, i) =>
        `[Quelle ${i + 1} | Kategorie: ${c.category} | Score: ${c.score.toFixed(3)}]\n${c.content}`
    )
    .join("\n\n---\n\n");
}

/**
 * Vollständige RAG-Abfrage: Retrieval → Generation.
 */
export async function ragQuery(
  userQuery: string,
  config: Partial<RAGConfig> = {},
  conversationHistory: { role: string; content: string }[] = []
): Promise<RAGResult> {
  const finalConfig = { ...DEFAULT_CONFIG, ...config };

  // 1. Relevante Chunks abrufen
  const sources = await retrieve(userQuery, finalConfig);

  if (sources.length === 0) {
    return {
      answer: "Ich konnte leider keine relevanten Informationen finden, um diese Frage zu beantworten.",
      sources: [],
    };
  }

  // 2. Kontext für das LLM aufbereiten
  const context = buildContext(sources);

  // 3. Antwort mit LLM generieren
  const systemPrompt = `Du bist der persönliche KI-Assistent von Peguy Rusty Kana Donwoung, einem Software & Data Architect.
Beantworte Fragen AUSSCHLIESSLICH auf Basis des bereitgestellten Kontextes.
Antworte präzise, professionell und prägnant in der Sprache des Nutzers.
Falls eine Information nicht im Kontext enthalten ist, kommuniziere dies deutlich.

Kontext:
${context}`;

  const messages = [
    ...conversationHistory.slice(-6), // Die letzten 3 Dialog-Runden beibehalten
    { role: "user", content: userQuery },
  ];

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: finalConfig.model,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
      temperature: 0.2,
      max_tokens: 800,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`OpenAI Chat API Fehler: ${JSON.stringify(error)}`);
  }

  const data = await response.json();
  const answer = data.choices[0].message.content as string;

  return {
    answer,
    sources,
    tokensUsed: data.usage?.total_tokens,
  };
}