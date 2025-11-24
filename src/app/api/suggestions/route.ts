import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/database";
import crypto from "crypto";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

function hashIP(ip: string): string {
  return crypto.createHash("sha256").update(ip).digest("hex");
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const ipHash = hashIP(ip);

    // Rate limiting
    const rateLimitResult = rateLimit(ipHash);
    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Muitas requisições. Tente novamente mais tarde.",
        },
        { status: 429 },
      );
    }

    const { message } = await req.json();

    if (!message || message.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "Mensagem não pode ser vazia" },
        { status: 400 },
      );
    }

    if (message.length > 1000) {
      return NextResponse.json(
        {
          success: false,
          error: "Mensagem muito longa (máximo 1000 caracteres)",
        },
        { status: 400 },
      );
    }

    const db = await getDatabase();
    const collection = db.collection("suggestions");

    const suggestion = {
      message: message.trim(),
      date: new Date(),
      ipHash,
      createdAt: new Date(),
    };

    await collection.insertOne(suggestion);

    return NextResponse.json(
      { success: true, message: "Sugestão enviada com sucesso!" },
      {
        status: 201,
        headers: {
          "X-RateLimit-Remaining": rateLimitResult.remaining.toString(),
        },
      },
    );
  } catch (error) {
    console.error("Erro ao criar sugestão:", error);
    return NextResponse.json(
      { success: false, error: "Erro interno do servidor" },
      { status: 500 },
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const db = await getDatabase();
    const collection = db.collection("suggestions");

    const suggestions = await collection
      .find({})
      .sort({ date: -1 })
      .limit(100)
      .toArray();

    const formattedSuggestions = suggestions.map((doc) => ({
      _id: doc._id.toString(),
      message: doc.message,
      date: doc.date,
      ipHash: doc.ipHash,
    }));

    return NextResponse.json({
      success: true,
      data: formattedSuggestions,
    });
  } catch (error) {
    console.error("Erro ao buscar sugestões:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar sugestões" },
      { status: 500 },
    );
  }
}
