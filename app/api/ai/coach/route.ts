import { createClient } from "@/lib/supabase/server";
import { consumeGeminiSse, openGeminiStream } from "@/lib/gemini";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type AiMode = "socratic" | "sheet" | "quiz" | "method";

type ErrorCategory =
  | "calcul"
  | "methode"
  | "theoreme"
  | "redaction"
  | "comprehension";

const VALID_MODES = new Set<AiMode>(["socratic", "sheet", "quiz", "method"]);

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
    .slice(-14);
}

function buildModeInstructions(mode: AiMode, userRole: string): string {
  if (mode === "sheet") {
    return [
      "MODE ACTIF : GÉNÉRATEUR DE FICHE DE RÉVISION COMPLÈTE.",
      "Produis une fiche claire, structurée et prête à imprimer avec les sections suivantes :",
      "1. Essentiel du cours (définitions ou idées clés en points concis)",
      "2. Formules, théorèmes, dates ou notions indispensables",
      "3. Méthode type d'examen (étapes pour réussir au devoir ou au Bac)",
      "4. Pièges fréquents à éviter",
      "5. 3 questions flash d'auto-évaluation (sans les réponses immédiates, pour que l'utilisateur se teste).",
    ].join("\n");
  }

  if (mode === "quiz") {
    return [
      "MODE ACTIF : MINI-QUIZ D'ENTRAÎNEMENT PROGRESSIF.",
      "Si l'utilisateur demande un quiz : propose exactement 3 questions progressives (facile, intermédiaire, niveau Bac) adaptées à la matière, sans donner les réponses tout de suite, et invite-le à répondre (ex. 1: ..., 2: ..., 3: ...).",
      "Si l'utilisateur envoie ses réponses : corrige chaque réponse avec bienveillance, attribue un score sur 3, explique brièvement les points à corriger et propose un conseil ciblé.",
    ].join("\n");
  }

  if (mode === "method") {
    return [
      "MODE ACTIF : MÉTHODOLOGIE & PLAN DE RÉVISION.",
      userRole === "teacher"
        ? "Aide l'enseignant à concevoir une progression pédagogique, un barème clair ou des exercices différenciés adaptés au programme algérien."
        : "Propose une méthode de travail concrète et un mini-plan de révision réaliste (créneaux courts, étapes de rédaction ou de démonstration propres à la matière demandée).",
    ].join("\n");
  }

  return [
    "MODE ACTIF : COACH SOCRATIQUE (GUIDAGE SANS DONNER LA RÉPONSE).",
    "1. Ne donne JAMAIS la solution finale ni la démonstration complète d'emblée, même si l'élève insiste.",
    "2. Réponds de façon courte et claire (5 à 7 lignes max) : valide ce qui est juste, donne un indice précis et pose UNE seule question pour faire avancer l'élève.",
    "3. Encourage la rigueur méthodologique propre à la matière (démonstration en sciences, analyse/argumentation en langues et humanités).",
  ].join("\n");
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json(
        {
          error:
            "Clé GEMINI_API_KEY absente dans Vercel (Settings - Environment Variables).",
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
      return Response.json(
        { error: "Session expirée. Veuillez vous reconnecter." },
        { status: 401 }
      );
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role, class_id, full_name")
      .eq("id", user.id)
      .maybeSingle();

    if (!profile) {
      return Response.json({ error: "Profil introuvable." }, { status: 403 });
    }

    const body = (await request.json()) as {
      message?: string;
      mode?: string;
      subjectName?: string;
      level?: string;
      chapterId?: string | null;
      sessionId?: string | null;
      errorCategory?: string | null;
      history?: ChatMessage[];
      locale?: "ar" | "fr" | "en";
    };

    const userMessage = (body.message ?? "").trim();
    if (!userMessage || userMessage.length > 2500) {
      return Response.json(
        { error: "Votre demande doit contenir entre 1 et 2500 caractères." },
        { status: 400 }
      );
    }

    const locale =
      body.locale === "en" ? "en" : body.locale === "fr" ? "fr" : "ar";

    const mode: AiMode =
      body.mode && VALID_MODES.has(body.mode as AiMode)
        ? (body.mode as AiMode)
        : "socratic";

    const subjectName = (body.subjectName ?? "Toutes matières").trim();
    const level = (body.level ?? "3AS").trim();
    const chapterId =
      typeof body.chapterId === "string" && body.chapterId.length > 0
        ? body.chapterId
        : null;

    const errorCategory: ErrorCategory =
      body.errorCategory &&
      VALID_CATEGORIES.has(body.errorCategory as ErrorCategory)
        ? (body.errorCategory as ErrorCategory)
        : "methode";

    const isStudent = profile.role === "student";

    // Contexte historique (BDD pour les élèves, mémoire client pour les autres rôles)
    let existingMessages: ChatMessage[] = normalizeMessages(body.history);
    let sessionId: string | null =
      isStudent && typeof body.sessionId === "string" && body.sessionId.length > 0
        ? body.sessionId
        : null;

    if (isStudent && sessionId) {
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

    // Consignes éventuelles des professeurs (uniquement pour les élèves)
    let teacherGuardrails = "";
    if (isStudent && profile.class_id) {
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

    const systemPrompt = [
      "Tu es l'Assistant Pédagogique Polyvalent du Lycée Régional des Mathématiques Sadek Hamani de Constantine (programme officiel algérien 1AS, 2AS, 3AS — toutes matières : Mathématiques, Physique, SNV, Arabe, Français, Anglais, Histoire-Géographie, Philosophie, Sciences Islamiques, Informatique).",
      `Matière ciblée : ${subjectName} | Niveau : ${level}.`,
      `Rôle de l'utilisateur : ${profile.role}.`,
      `Langue : réponds dans la langue du message de l'utilisateur (français ou arabe). Interface actuelle : ${
        locale === "ar" ? "arabe" : locale === "en" ? "anglais" : "français"
      }.`,
      buildModeInstructions(mode, profile.role),
      teacherGuardrails
        ? `Consignes prioritaires des enseignants de la classe :\n${teacherGuardrails}`
        : "",
      "Format : sois direct, lisible, sans blabla d'introduction inutile, avec des puces claires et des titres courts.",
    ]
      .filter(Boolean)
      .join("\n\n");

    const streamRes = await openGeminiStream({
      apiKey,
      systemPrompt,
      contents: updatedHistory.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        text: m.content,
      })),
      temperature: mode === "sheet" ? 0.35 : 0.45,
      maxOutputTokens: mode === "sheet" ? 1800 : 1000,
      speedMode: mode === "socratic" ? "fast" : "balanced",
    });

    if (!streamRes.ok) {
      return Response.json({ error: streamRes.error }, { status: 502 });
    }

    const encoder = new TextEncoder();

    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        const sendEvent = (data: Record<string, unknown>) => {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(data)}\n\n`)
          );
        };

        try {
          const fullReply = await consumeGeminiSse(
            streamRes.response,
            (delta) => {
              sendEvent({ type: "delta", text: delta });
            }
          );

          const finalText =
            fullReply.trim() ||
            (locale === "ar"
              ? "هل يمكنك توضيح طلبك أكثر حتى أساعدك بدقة؟"
              : "Peux-tu préciser ta question ou le chapitre souhaité ?");

          // Sauvegarde privée élève -> alimente automatiquement le Radar anonymisé
          if (isStudent) {
            const finalMessages: ChatMessage[] = [
              ...updatedHistory,
              { role: "assistant", content: finalText },
            ];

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
          }

          sendEvent({
            type: "done",
            sessionId,
            model: streamRes.model,
          });
        } catch (err) {
          console.error("Coach stream error:", err);
          sendEvent({
            type: "error",
            error: "Interruption pendant la réponse IA.",
          });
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
    console.error("Coach API unexpected error:", err);
    return Response.json(
      { error: "Erreur interne du Studio IA." },
      { status: 500 }
    );
  }
}
