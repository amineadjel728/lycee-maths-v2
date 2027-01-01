export type GeminiTurn = {
  role: "user" | "model";
  text: string;
};

type ListedModel = {
  name?: string;
  supportedGenerationMethods?: string[];
};

let cachedModels: Record<"fast" | "balanced", string[] | null> = {
  fast: null,
  balanced: null,
};

function scoreModel(rawName: string, speedMode: "fast" | "balanced"): number {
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
    "thinking",
  ];
  if (blocked.some((word) => name.includes(word))) return -1000;

  let score = 0;
  const versionMatch = name.match(/gemini-(\d+(?:\.\d+)?)/);
  if (versionMatch) {
    score += parseFloat(versionMatch[1]) * 60;
  }

  // Toujours prioriser la rapidité des modèles Flash/Lite plutôt que Pro
  if (name.includes("flash-lite")) {
    score += speedMode === "fast" ? 360 : 300;
  } else if (name.includes("flash")) {
    score += speedMode === "fast" ? 310 : 340;
  } else if (name.includes("pro")) {
    score -= 120;
  }

  if (name.includes("latest")) score += 45;
  if (name.includes("preview")) score -= 25;
  if (name.includes("exp")) score -= 40;

  return score;
}

async function discoverModels(
  apiKey: string,
  speedMode: "fast" | "balanced"
): Promise<string[]> {
  const cached = cachedModels[speedMode];
  if (cached && cached.length > 0) {
    return cached;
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
      score: scoreModel(m.name, speedMode),
    }))
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((m) => m.name)
    .slice(0, 4);

  if (ranked.length > 0) {
    cachedModels[speedMode] = ranked;
  }

  return ranked;
}

function buildPayload({
  model,
  systemPrompt,
  contents,
  temperature,
  maxOutputTokens,
  disableThinking,
}: {
  model: string;
  systemPrompt: string;
  contents: GeminiTurn[];
  temperature: number;
  maxOutputTokens: number;
  disableThinking: boolean;
}) {
  const generationConfig: Record<string, unknown> = {
    temperature,
    maxOutputTokens,
  };

  // Réduit drastiquement la latence sur les modèles 2.5 Flash
  if (disableThinking && /2\.5-flash/i.test(model)) {
    generationConfig.thinkingConfig = { thinkingBudget: 0 };
  }

  return JSON.stringify({
    systemInstruction: {
      parts: [{ text: systemPrompt }],
    },
    contents: contents.map((c) => ({
      role: c.role,
      parts: [{ text: c.text }],
    })),
    generationConfig,
  });
}

export async function openGeminiStream({
  apiKey,
  systemPrompt,
  contents,
  temperature = 0.4,
  maxOutputTokens = 1400,
  speedMode = "balanced",
}: {
  apiKey: string;
  systemPrompt: string;
  contents: GeminiTurn[];
  temperature?: number;
  maxOutputTokens?: number;
  speedMode?: "fast" | "balanced";
}): Promise<
  | { ok: true; response: Response; model: string }
  | { ok: false; error: string }
> {
  const customModel = process.env.GEMINI_MODEL?.trim();
  const discovered = await discoverModels(apiKey, speedMode);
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
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:streamGenerateContent?alt=sse&key=${encodeURIComponent(apiKey)}`;

    let res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: buildPayload({
        model,
        systemPrompt,
        contents,
        temperature,
        maxOutputTokens,
        disableThinking: true,
      }),
    });

    // Si le modèle refuse thinkingConfig (400), on retente immédiatement sans
    if (res.status === 400 && /2\.5-flash/i.test(model)) {
      res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: buildPayload({
          model,
          systemPrompt,
          contents,
          temperature,
          maxOutputTokens,
          disableThinking: false,
        }),
      });
    }

    if (res.ok && res.body) {
      return { ok: true, response: res, model };
    }

    lastStatus = res.status;
    const errText = await res.text();
    console.error(`Gemini Stream error (${model}, ${res.status}):`, errText);

    if (res.status === 404) {
      cachedModels[speedMode] = null;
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

export async function consumeGeminiSse(
  response: Response,
  onDelta: (chunkText: string) => void
): Promise<string> {
  const reader = response.body?.getReader();
  if (!reader) return "";

  const decoder = new TextDecoder();
  let buffer = "";
  let fullText = "";

  const processLine = (rawLine: string) => {
    const line = rawLine.trim();
    if (!line.startsWith("data:")) return;
    const payload = line.slice(5).trim();
    if (!payload || payload === "[DONE]") return;

    try {
      const parsed = JSON.parse(payload) as {
        candidates?: Array<{
          content?: {
            parts?: Array<{ text?: string; thought?: boolean }>;
          };
        }>;
      };

      const parts = parsed.candidates?.[0]?.content?.parts ?? [];
      for (const part of parts) {
        if (part.thought) continue;
        if (typeof part.text === "string" && part.text.length > 0) {
          fullText += part.text;
          onDelta(part.text);
        }
      }
    } catch {
      // Ignore les lignes partielles non JSON
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      processLine(line);
    }
  }

  if (buffer.trim()) {
    processLine(buffer);
  }

  return fullText;
}
