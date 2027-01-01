import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type ErrorCategory =
  | "calcul"
  | "methode"
  | "theoreme"
  | "redaction"
  | "comprehension";

const VALID_CATEGORIES = new Set<ErrorCategory>([
  "calcul",
  "methode",
  "theoreme",
  "redaction",
  "comprehension",
]);

function normalizeMessages(raw: unknown): ChatMessage[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item): item is ChatMessage =>
        typeof item === "object" &&
        item !== null &&
        ((item as ChatMessage).role === "user" ||
          (item as ChatMessage).role === "assistant") &&
        typeof (item as ChatMessage).content === "string"
    )
    .slice(-16);
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Clé GEMINI_API_KEY absente dans Vercel (Settings > Environment Variables).",
        },
        { status: 500 }
      );
    }

    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Session expirée. Veuillez vous reconnecter." },
        { status: 401 }
      );
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role, class_id, full_name")
      .eq("id", user.id)
      .maybeSingle();

    if (!profile || profile.role !== "student") {
      return NextResponse.json(
        { error: "Le Coach IA socratique est strictement réservé aux élèves." },
        { status: 403 }
      );
    }

    const body = (await request.json()) as {
      message?: string;
      chapterId?: string | null;
      sessionId?: string | null;
      errorCategory?: string | null;
      locale?: "fr" | "ar";
    };

    const userMessage = (body.message ?? "").trim();
    if (!userMessage || userMessage.length > 2000) {
      return NextResponse.json(
        { error: "Votre message doit contenir entre 1 et 2000 caractères." },
        { status: 400 }
      );
    }

    const locale = body.locale === "ar" ? "ar" : "fr";
    const chapterId =
      typeof body.chapterId === "string" && body.chapterId.length > 0
        ? body.chapterId
        : null;

    const errorCategory: ErrorCategory =
      body.errorCategory &&
      VALID_CATEGORIES.has(body.errorCategory as ErrorCategory)
        ? (body.errorCategory as ErrorCategory)
        : "methode";

    // Contexte pédagogique : chapitre + consignes IA du professeur
    let chapterLabel = "Mathématiques (programme 1AS–3AS Algérie)";
    if (chapterId) {
      const { data: chap } = await supabase
        .from("chapters")
        .select("title_fr, title_ar")
        .eq("id", chapterId)
        .maybeSingle();
      if (chap) {
        chapterLabel = `${chap.title_fr} / ${chap.title_ar}`;
      }
    }

    let teacherGuardrails = "";
    if (profile.class_id) {
      const { data: assessments } = await supabase
        .from("assessments")
        .select("title, teacher_ai_guardrail")
        .eq("class_id", profile.class_id)
        .not("teacher_ai_guardrail", "is", null)
        .limit(3);

      if (assessments && assessments.length > 0) {
        teacherGuardrails = assessments
          .map((a) => `- ${a.title} : ${a.teacher_ai_guardrail}`)
          .join("\n");
      }
    }

    // Chargement éventuel de l'historique privé de la session
    let existingMessages: ChatMessage[] = [];
    let sessionId: string | null =
      typeof body.sessionId === "string" && body.sessionId.length > 0
        ? body.sessionId
        : null;

    if (sessionId) {
      const { data: existingSession } = await supabase
        .from("ai_coach_sessions")
        .select("id, messages")
        .eq("id", sessionId)
        .eq("student_id", user.id)
        .maybeSingle();

      if (existingSession) {
        existingMessages = normalizeMessages(existingSession.messages);
      } else {
        sessionId = null;
      }
    }

    const updatedHistory: ChatMessage[] = [
      ...existingMessages,
      { role: "user", content: userMessage },
    ];

    const systemPrompt = [
      "Tu es le Coach IA Socratique officiel du Lycée Régional des Mathématiques Sadek Hamani de Constantine (niveau lycée filière Mathématiques algérienne, 1AS à 3AS).",
      "RÈGLES PÉDAGOGIQUES STRICTES :",
      "1. Ne donne JAMAIS la réponse numérique finale ni la démonstration complète d'emblée, même si l'élève insiste.",
      "2. Guide l'élève étape par étape avec une explication courte (max 5 à 7 lignes), un indice ciblé et UNE seule question précise pour le faire avancer par lui-même.",
      "3. Valide ce qui est juste dans sa tentative, pointe gentiment la faille (calcul, méthode, théorème, rédaction ou compréhension) et encourage la rigueur du Baccalauréat.",
      "4. Réponds dans la langue du message de l'élève (français ou arabe). Langue d'interface actuelle : " +
        (locale === "ar" ? "arabe" : "français") +
        ".",
      `5. Chapitre actif : ${chapterLabel}. Type de difficulté signalé : ${errorCategory}.`,
      teacherGuardrails
        ? `6. Consignes prioritaires des enseignants de la classe à respecter absolument :\n${teacherGuardrails}`
        : "",
    ]
      .filter(Boolean)
      .join("\n");

    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemPrompt }],
          },
          contents: updatedHistory.map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
          })),
          generationConfig: {
            temperature: 0.45,
            maxOutputTokens: 600,
          },
        }),
      }
    );

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      console.error("Gemini Coach error:", errText);
      return NextResponse.json(
        {
          error:
            "Le service IA est temporairement indisponible. Vérifiez la clé GEMINI_API_KEY sur Vercel.",
        },
        { status: 502 }
      );
    }

    const geminiJson = (await geminiRes.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const reply =
      geminiJson.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? "")
        .join("")
        .trim() ||
      (locale === "ar"
        ? "هل يمكنك توضيح الخطوة التي توقفت عندها حتى نراجعها معاً؟"
        : "Peux-tu me montrer la première étape que tu as essayée pour qu'on avance ensemble ?");

    const finalMessages: ChatMessage[] = [
      ...updatedHistory,
      { role: "assistant", content: reply },
    ];

    // Sauvegarde dans le sanctuaire privé (ai_coach_sessions) -> alimente le Radar anonymisé prof
    if (sessionId) {
      await supabase
        .from("ai_coach_sessions")
        .update({
          chapter_id: chapterId,
          error_category: errorCategory,
          messages: finalMessages,
        })
        .eq("id", sessionId)
        .eq("student_id", user.id);
    } else {
      const { data: inserted } = await supabase
        .from("ai_coach_sessions")
        .insert({
          student_id: user.id,
          chapter_id: chapterId,
          error_category: errorCategory,
          messages: finalMessages,
        })
        .select("id")
        .single();
      if (inserted?.id) sessionId = inserted.id;
    }

    return NextResponse.json({
      reply,
      sessionId,
      messages: finalMessages,
    });
  } catch (err) {
    console.error("Coach API unexpected error:", err);
    return NextResponse.json(
      { error: "Erreur interne du Coach IA." },
      { status: 500 }
    );
  }
}
