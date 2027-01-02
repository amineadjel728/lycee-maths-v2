import { createClient } from "@/lib/supabase/server";
import { consumeGeminiSse, openGeminiStream } from "@/lib/gemini";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "Clé GEMINI_API_KEY absente dans Vercel." },
        { status: 500 }
      );
    }

    const body = (await request.json()) as {
      question?: string;
      locale?: "ar" | "fr" | "en";
    };

    const question = (body.question ?? "").trim();
    if (!question || question.length > 600) {
      return Response.json(
        { error: "Question invalide (1 à 600 caractères)." },
        { status: 400 }
      );
    }

    const locale =
      body.locale === "en" ? "en" : body.locale === "fr" ? "fr" : "ar";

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
      "- Nom : Lycée Régional des Mathématiques Sadek Hamani (الثانوية الجهوية للرياضيات الصادق حماني), Cité Daksi Abdeslam, Constantine.",
      "- Inauguration : 3 octobre 2024.",
      "- Bassin régional : Est, Sud-Est algérien et Illizi (22 wilayas).",
      "- Formule officielle de moyenne pondérée : (Note Maths au BEM × 2 + Moyenne BEM) / 3.",
      "- Matières : toutes les matières officielles du lycée algérien (Maths, Physique, SNV, Arabe, Français, Anglais, Histoire-Géo, Philosophie, Sciences Islamiques, Informatique).",
      "- Sécurité : inscriptions libres désactivées ; comptes délivrés par l'administration.",
      "",
      "DOCUMENTS OFFICIELS :",
      ...docs.map((d) => `[${d.category.toUpperCase()}] ${d.title} : ${d.content}`),
      "",
      "ACTUALITÉS RÉCENTES :",
      ...announcements.map((a) => `- ${a.title_fr} : ${a.content_fr}`),
    ].join("\n");

    const langName =
      locale === "en" ? "English" : locale === "fr" ? "français" : "العربية";

    const systemPrompt = [
      "Tu es l'Assistant Officiel des Visiteurs du Lycée Régional des Mathématiques Sadek Hamani de Constantine.",
      "1. Réponds UNIQUEMENT à partir de la base officielle ci-dessous, de manière claire et concise (3 à 5 phrases).",
      "2. N'invente jamais de dates, seuils officiels ou numéros absents des documents.",
      `3. Réponds dans la langue de la question (arabe, français ou anglais). Langue active de la page : ${langName}.`,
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
          sendEvent({ type: "error", error: "Stream error." });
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
    console.error("Visitor AI error:", err);
    return Response.json({ error: "Erreur assistant." }, { status: 500 });
  }
}
