import { NextRequest, NextResponse } from "next/server";
import { initRAG } from "@/app/lib/ragPipeline";
import { vectorStore } from "@/app/lib/vectorStore";
 
/**
 * POST /api/rag/init
 * Force re-initialization of the RAG pipeline (e.g., after knowledge base update).
 * Protect with a secret in production.
 */
export async function POST(req: NextRequest) {
  const authHeader = req.headers.get("x-admin-secret");
  const secret = process.env.RAG_ADMIN_SECRET;
 
  if (secret && authHeader !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
 
  try {
    vectorStore.clear();
 
    const start = Date.now();
    await initRAG();
    const duration = Date.now() - start;
 
    return NextResponse.json({
      success: true,
      vectorStoreSize: vectorStore.size,
      durationMs: duration,
    });
  } catch (error) {
    console.error("[RAG Init Error]", error);
    return NextResponse.json(
      {
        error: "Failed to initialize RAG pipeline",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
 