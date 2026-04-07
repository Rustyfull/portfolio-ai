import { initRAG, ragQuery } from "@/app/lib/ragPipeline";
import { RAGConfig } from "@/app/model/types/rag.types";
import { NextRequest, NextResponse } from "next/server";

let initialized = false;

export async function POST(req: NextRequest) {
  try {
    if (!initialized) {
      await initRAG();
      initialized = true;
    }

    const body = await req.json();
    const {
      query,
      config,
      history = [],
    }: {
      query: string;
      config?: Partial<RAGConfig>;
      history?: { role: string; content: string }[];
    } = body;

    if (!query || typeof query !== "string" || query.trim().length === 0) {
      return NextResponse.json(
        {
          error: "Query is required an must be a non-empty string",
        },
        { status: 400 },
      );
    }

    if (query.length > 2000) {
      return NextResponse.json(
        {
          error: "query must be under 2000 characters",
        },
        {
          status: 400,
        },
      );
    }

    const result = await ragQuery(query.trim(), config, history);

    return NextResponse.json({
      answer: result.answer,
      sources: result.sources.map((s) => ({
        id: s.id,
        category: s.category,
        score: Number.parseFloat(s.score.toFixed(4)),
        contentPreview:
          s.content.slice(0, 150) + (s.content.length > 150 ? "...." : ""),
      })),
      tokenUsed: result.tokensUsed,
    });
  } catch (err) {
    console.error("[RAG API ERROR]", err);
    return NextResponse.json(
      {
        error: "Internal server error",
        message: err instanceof Error ? err.message : "Unknown error",
      },
      {
        status: 500,
      },
    );
  }
}

export async function GET() {
  const { vectorStore } = await import("@/app/lib/vectorStore");
  return NextResponse.json({
    status: "ok",
    initialized,
    vectorSIue: vectorStore.size,
  });
}
