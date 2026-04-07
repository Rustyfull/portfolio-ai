import { KnowledgeChunk, ChunkingOptions } from "../model/types/rag.types";



/**
 * Splits a KnowledgeChunk content into sub-chunks with optional overlap.
 * For structured content (bullet lists), splits by line groups.
 * For prose, splits by sentence / char limit.
 */
export function chunkDocument(
  doc: KnowledgeChunk,
  options: ChunkingOptions = {}
): KnowledgeChunk[] {
  const { maxChunkSize = 600, overlap = 80 } = options;

  const content = doc.content.trim();

  // If content fits in one chunk, return as-is
  if (content.length <= maxChunkSize) {
    return [doc];
  }

  const isBulletList = /^[-*•]\s/m.test(content) || /^\d+\.\s/m.test(content);

  if (isBulletList) {
    return splitByLines(doc, content, maxChunkSize, overlap);
  }

  return splitByChars(doc, content, maxChunkSize, overlap);
}

function splitByLines(
  doc: KnowledgeChunk,
  content: string,
  maxChunkSize: number,
  overlap: number
): KnowledgeChunk[] {
  const lines = content.split("\n").filter((l) => l.trim().length > 0);
  const chunks: KnowledgeChunk[] = [];

  let current: string[] = [];
  let currentSize = 0;
  let chunkIndex = 0;

  for (const line of lines) {
    if (currentSize + line.length > maxChunkSize && current.length > 0) {
      chunks.push(buildChunk(doc, current.join("\n"), chunkIndex++));

      // Overlap: keep last few lines
      const overlapLines: string[] = [];
      let overlapSize = 0;
      for (let i = current.length - 1; i >= 0; i--) {
        if (overlapSize + current[i].length <= overlap) {
          overlapLines.unshift(current[i]);
          overlapSize += current[i].length;
        } else break;
      }

      current = overlapLines;
      currentSize = overlapSize;
    }

    current.push(line);
    currentSize += line.length;
  }

  if (current.length > 0) {
    chunks.push(buildChunk(doc, current.join("\n"), chunkIndex));
  }

  return chunks;
}

function splitByChars(
  doc: KnowledgeChunk,
  content: string,
  maxChunkSize: number,
  overlap: number
): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [];
  let start = 0;
  let chunkIndex = 0;

  while (start < content.length) {
    let end = start + maxChunkSize;

    if (end < content.length) {
      // Find nearest sentence boundary
      const boundary = content.lastIndexOf(".", end);
      if (boundary > start + maxChunkSize / 2) {
        end = boundary + 1;
      }
    } else {
      end = content.length;
    }

    const chunkContent = content.slice(start, end).trim();
    chunks.push(buildChunk(doc, chunkContent, chunkIndex++));

    start = end - overlap;
    if (start >= content.length) break;
  }

  return chunks;
}

function buildChunk(
  doc: KnowledgeChunk,
  content: string,
  index: number
): KnowledgeChunk {
  return {
    id: index === 0 ? doc.id : `${doc.id}-chunk-${index}`,
    category: doc.category,
    content,
    keywords: doc.keywords,
  };
}

/**
 * Process all documents in the knowledge base
 */
export function chunkKnowledgeBase(
  docs: KnowledgeChunk[],
  options?: ChunkingOptions
): KnowledgeChunk[] {
  return docs.flatMap((doc) => chunkDocument(doc, options));
}