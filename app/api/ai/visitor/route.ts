import { createClient } from "@/lib/supabase/server";
import { consumeGeminiSse, openGeminiStream } from "@/lib/gemini";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json(
        {
          error:
            "Clé GEMINI_API_KEY non configurée dans Vercel (Settings - Environment Variables).",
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
      return Response.json(
        { error: "Veuillez poser une question (max 600 caractères)." },
        { status: 400 }
      );
    }

    const locale = body.locale === "ar" ? "ar" : "fr";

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
      "- Enseignement : Filière Mathématiques complète incluant toutes les matières officielles du programme national (Maths, Physique, SNV, Arabe, Français, Anglais, Histoire-Géo, Philosophie, Sciences Islamiques, Informatique).",
      "- Sécurité : Les inscriptions libres sur le site sont désactivées ; les comptes sont délivrés uniquement par l'administration.",
      "",
      "DOCUMENTS OFFICIELS PUBLIÉS :",
      ...docs.map((d) => `[${d.category.toUpperCase()}] ${d.title} : ${d.content}`),
      "",
      "ACTUALITÉS RÉCENTES :",
      ...announcements.map((a) => `- ${a.title_fr} : ${a.content_fr}`),
    ].join("\n");

    const systemPrompt = [
      "Tu es l'Assistant Officiel des Visiteurs du Lycée Régional des Mathématiques Sadek Hamani de Constantine.",
      "1. Réponds UNIQUEMENT à partir de la base officielle ci-dessous, de manière concise (3 à 5 phrases).",
      "2. N'invente jamais de dates, de seuils de moyenne BEM ou de coordonnées absents des documents.",
      "3. Si un détail manque, renvoie vers le collège d'origine, la Direction de l'Éducation ou le secrétariat du lycée.",
      `4. Réponds dans la langue de la question (français ou arabe). Interface actuelle : ${
        locale === "ar" ? "arabe" : "français"
      }.`,
      "",
      knowledgeBase,
    ].join("\n");

    const streamRes = await openGeminiStream({
      apiKey,
      systemPrompt,
      contents: [{ role: "user", text: question }],
      temperature: 0.2,
      maxOutputTokens: 600,
      speedMode: "fast",
    });

    if (!streamRes.ok) {
      return Response.json({ error: streamRes.error }, { status: 502 });
    }

    const encoder = new TextEncoder();
    const sourceTitles = docs.map((d) => d.title);

    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        const sendEvent = (data: Record<string, unknown>) => {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(data)}\n\n`)
          );
        };

        try {
          await consumeGeminiSse(streamRes.response, (delta) => {
            sendEvent({ type: "delta", text: delta });
          });
          sendEvent({ type: "done", sources: sourceTitles });
        } catch (err) {
          console.error("Visitor stream error:", err);
          sendEvent({ type: "error", error: "Erreur pendant la réponse." });
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
      },
    });
  } catch (err) {
    console.error("Visitor AI unexpected error:", err);
    return Response.json(
      { error: "Erreur lors de la consultation de l'assistant." },
      { status: 500 }
    );
  }
}
