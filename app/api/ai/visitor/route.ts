import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Clé GEMINI_API_KEY non configurée dans Vercel (Settings > Environment Variables).",
        },
        { status: 500 }
      );
    }

    const body = (await request.json()) as {
      question?: string;
      locale?: "fr" | "ar";
    };

    const question = (body.question ?? "").trim();
    if (!question || question.length > 600) {
      return NextResponse.json(
        { error: "Veuillez poser une question (max 600 caractères)." },
        { status: 400 }
      );
    }

    const locale = body.locale === "ar" ? "ar" : "fr";

    // Récupération en direct des documents officiels et annonces publiques Supabase
    const supabase = await createClient();
    const [docsRes, annRes] = await Promise.all([
      supabase
        .from("rag_documents")
        .select("title, category, content")
        .eq("is_public", true),
      supabase
        .from("announcements_incidents")
        .select("title_fr, content_fr, category")
        .eq("is_public", true)
        .order("created_at", { ascending: false })
        .limit(4),
    ]);

    const docs = docsRes.data ?? [];
    const announcements = annRes.data ?? [];

    const knowledgeBase = [
      "IDENTITÉ DE L'ÉTABLISSEMENT :",
      "- Nom officiel : Lycée Régional des Mathématiques Sadek Hamani (الثانوية الجهوية للرياضيات الصادق حماني).",
      "- Localisation : Cité Daksi Abdeslam, Constantine (Algérie).",
      "- Inauguration officielle : 3 octobre 2024.",
      "- Vocation : Pôle régional d'excellence accueillant les élèves sélectionnés de l'Est et du Sud-Est algérien après le BEM sur moyenne pondérée.",
      "- Sécurité : Les inscriptions en ligne sur le site sont désactivées ; les comptes élèves/parents sont délivrés uniquement par l'administration.",
      "",
      "DOCUMENTS OFFICIELS PUBLIÉS PAR L'ADMINISTRATION :",
      ...docs.map((d) => `[${d.category.toUpperCase()}] ${d.title} : ${d.content}`),
      "",
      "ACTUALITÉS PUBLIQUES RÉCENTES :",
      ...announcements.map((a) => `- ${a.title_fr} : ${a.content_fr}`),
    ].join("\n");

    const systemPrompt = [
      "Tu es l'Assistant Officiel des Visiteurs du Lycée Régional des Mathématiques Sadek Hamani de Constantine.",
      "RÈGLES STRICTES :",
      "1. Réponds UNIQUEMENT à partir de la base documentaire officielle ci-dessous.",
      "2. N'invente jamais de dates d'inscription, de seuils de moyenne BEM officiels ou de numéros de téléphone qui ne figurent pas dans les documents.",
      "3. Si une information précise manque, invite poliment la famille à se rapprocher de son collège d'origine, de sa Direction de l'Éducation ou du secrétariat du lycée.",
      "4. Réponds de manière claire, rassurante et concise (4 à 6 phrases maximum) dans la langue de la question (français ou arabe). Langue actuelle de la page : " +
        (locale === "ar" ? "arabe" : "français") +
        ".",
      "",
      knowledgeBase,
    ].join("\n");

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
          contents: [
            {
              role: "user",
              parts: [{ text: question }],
            },
          ],
          generationConfig: {
            temperature: 0.25,
            maxOutputTokens: 450,
          },
        }),
      }
    );

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      console.error("Gemini Visitor error:", errText);
      return NextResponse.json(
        { error: "Assistant temporairement indisponible. Réessayez dans un instant." },
        { status: 502 }
      );
    }

    const geminiJson = (await geminiRes.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const answer =
      geminiJson.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? "")
        .join("")
        .trim() ||
      (locale === "ar"
        ? "يرجى التواصل مع أمانة الثانوية للحصول على تفاصيل إضافية."
        : "Veuillez contacter le secrétariat du lycée pour obtenir cette précision.");

    return NextResponse.json({
      answer,
      sources: docs.map((d) => d.title),
    });
  } catch (err) {
    console.error("Visitor AI unexpected error:", err);
    return NextResponse.json(
      { error: "Erreur lors de la consultation de l'assistant." },
      { status: 500 }
    );
  }
}
