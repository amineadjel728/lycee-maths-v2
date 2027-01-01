export type GeminiTurn = {
  role: "user" | "model";
  text: string;
};

type ListedModel = {
  name?: string;
  supportedGenerationMethods?: string[];
};

let cachedModels: string[] | null = null;

function scoreModel(rawName: string): number {
  const name = rawName.replace(/^models\//, "").toLowerCase();
  if (!name.startsWith("gemini-")) return -1000;

  const blocked = [
    "embedding",
    "imagen",
    "veo",
    "tts",
    "audio",
    "image",
    "live",
    "robotics",
    "computer-use",
    "deep-research",
    "aqa",
    "vision",
  ];
  if (blocked.some((word) => name.includes(word))) return -1000;

  if (name === "gemini-flash-latest") return 1000;

  let score = 0;
  const versionMatch = name.match(/gemini-(\d+(?:\.\d+)?)/);
  if (versionMatch) {
    score += parseFloat(versionMatch[1]) * 100;
  }

  if (name.includes("flash")) score += 200;
  if (name.includes("lite")) score -= 25;
  if (name.includes("pro")) score += 20;
  if (name.includes("preview")) score -= 10;
  if (name.includes("exp")) score -= 30;
  if (name.includes("latest")) score += 40;

  return score;
}

async function discoverModels(apiKey: string): Promise<string[]> {
  if (cachedModels && cachedModels.length > 0) {
    return cachedModels;
  }

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(
      apiKey
    )}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    const errText = await res.text();
    console.error("Gemini ListModels error:", errText);
    return [];
  }

  const data = (await res.json()) as { models?: ListedModel[] };
  const ranked = (data.models ?? [])
    .filter(
      (m): m is { name: string; supportedGenerationMethods: string[] } =>
        typeof m.name === "string" &&
        Array.isArray(m.supportedGenerationMethods) &&
        m.supportedGenerationMethods.includes("generateContent")
    )
    .map((m) => ({
      name: m.name.replace(/^models\//, ""),
      score: scoreModel(m.name),
    }))
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((m) => m.name)
    .slice(0, 4);

  if (ranked.length > 0) {
    cachedModels = ranked;
  }

  return ranked;
}

async function callGeminiModel({
  apiKey,
  model,
  systemPrompt,
  contents,
  temperature,
  maxOutputTokens,
}: {
  apiKey: string;
  model: string;
  systemPrompt: string;
  contents: GeminiTurn[];
  temperature: number;
  maxOutputTokens: number;
}) {
  return fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemPrompt }],
        },
        contents: contents.map((c) => ({
          role: c.role,
          parts: [{ text: c.text }],
        })),
        generationConfig: {
          temperature,
          maxOutputTokens,
        },
      }),
    }
  );
}

export async function generateGeminiReply({
  apiKey,
  systemPrompt,
  contents,
  temperature = 0.4,
  maxOutputTokens = 1200,
}: {
  apiKey: string;
  systemPrompt: string;
  contents: GeminiTurn[];
  temperature?: number;
  maxOutputTokens?: number;
}): Promise<
  { ok: true; text: string; model: string } | { ok: false; error: string }
> {
  const customModel = process.env.GEMINI_MODEL?.trim();
  const discovered = await discoverModels(apiKey);
  const candidates = Array.from(
    new Set([...(customModel ? [customModel] : []), ...discovered])
  );

  if (candidates.length === 0) {
    return {
      ok: false,
      error: "Aucun modèle Gemini disponible pour cette clé API.",
    };
  }

  let lastStatus = 502;
  let lastModel = candidates[0];

  for (const model of candidates) {
    lastModel = model;
    const res = await callGeminiModel({
      apiKey,
      model,
      systemPrompt,
      contents,
      temperature,
      maxOutputTokens,
    });

    if (res.ok) {
      const json = (await res.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };
      const text =
        json.candidates?.[0]?.content?.parts
          ?.map((p) => p.text ?? "")
          .join("")
          .trim() ?? "";

      return { ok: true, text, model };
    }

    lastStatus = res.status;
    const errText = await res.text();
    console.error(`Gemini API error (${model}, ${res.status}):`, errText);

    if (res.status === 404) {
      cachedModels = null;
      continue;
    }

    if (res.status === 429) {
      continue;
    }

    break;
  }

  return {
    ok: false,
    error: `Service IA indisponible (${lastStatus} sur ${lastModel}).`,
  };
}
