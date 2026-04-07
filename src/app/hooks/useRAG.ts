"use client";
 
import { UseRAGOptions, RAGMessage } from "@/app/model/types/rag.types";
import { useState, useCallback, useRef } from "react";
 

 
export function useRAG(options: UseRAGOptions = {}) {
  const [messages, setMessages] = useState<RAGMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const historyRef = useRef<{ role: string; content: string }[]>([]);
 
  const query = useCallback(
    async (userQuery: string) => {
      if (!userQuery.trim()) return;
      setError(null);
      setIsLoading(true);
 
      // Optimistically add user message
      const userMessage: RAGMessage = {
        role: "user",
        content: userQuery,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMessage]);
 
      // Update history for multi-turn context
      historyRef.current = [
        ...historyRef.current,
        { role: "user", content: userQuery },
      ];
 
      try {
        const response = await fetch("/api/rag/query", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: userQuery,
            config: {
              topK: options.topK ?? 4,
              similarityThreshold: options.similarityThreshold ?? 0.3,
            },
            history: historyRef.current.slice(-6),
          }),
        });
 
        if (!response.ok) {
          const err = await response.json();
          throw new Error(err.message || "RAG query failed");
        }
 
        const data = await response.json();
 
        const assistantMessage: RAGMessage = {
          role: "assistant",
          content: data.answer,
          sources: data.sources,
          tokensUsed: data.tokensUsed,
          timestamp: new Date(),
        };
 
        setMessages((prev) => [...prev, assistantMessage]);
 
        // Update history with assistant response
        historyRef.current = [
          ...historyRef.current,
          { role: "assistant", content: data.answer },
        ];
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        setError(message);
 
        // Remove optimistic user message on error
        setMessages((prev) => prev.slice(0, -1));
        historyRef.current = historyRef.current.slice(0, -1);
      } finally {
        setIsLoading(false);
      }
    },
    [options.topK, options.similarityThreshold]
  );
 
  const reset = useCallback(() => {
    setMessages([]);
    setError(null);
    historyRef.current = [];
  }, []);
 
  return { messages, isLoading, error, query, reset };
}
 