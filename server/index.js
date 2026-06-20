import "dotenv/config";
import express from "express";
import Anthropic from "@anthropic-ai/sdk";

const app = express();
app.use(express.json({ limit: "12mb" }));

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from env

const MODEL = "claude-opus-4-8";

// Structured-output schema — guarantees the analysis comes back as valid JSON.
// (No numeric min/max constraints: the API's structured-output schema subset
// doesn't support them, so we bound those values in the prompt instead.)
const SCAN_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    eyesDetected: {
      type: "boolean",
      description: "True only if one or both human eyes are clearly visible.",
    },
    redness: { type: "string", enum: ["low", "medium", "high"] },
    puffiness: { type: "string", enum: ["low", "medium", "high"] },
    fatigue: { type: "string", enum: ["low", "medium", "high"] },
    openness: {
      type: "integer",
      description: "How open the eyes are, 0 (closed) to 100 (wide open).",
    },
    irritationTrend: {
      type: "string",
      enum: ["improving", "stable", "worsening"],
    },
    confidence: {
      type: "integer",
      description: "Your confidence in this read, 0 to 100.",
    },
    summary: {
      type: "string",
      description:
        "One or two warm, plain-English sentences describing how the eyes look right now.",
    },
    observations: {
      type: "array",
      items: { type: "string" },
      description: "2-4 specific things you notice (e.g. 'slight redness along the lower lid').",
    },
    suggestions: {
      type: "array",
      items: { type: "string" },
      description: "2-4 short, practical comfort suggestions tailored to what you see.",
    },
    redFlags: {
      type: "array",
      items: { type: "string" },
      description:
        "Leave EMPTY unless you see a genuine reason to seek prompt care (e.g. signs of injury, significant swelling, a foreign object). Do not pad this.",
    },
  },
  required: [
    "eyesDetected",
    "redness",
    "puffiness",
    "fatigue",
    "openness",
    "irritationTrend",
    "confidence",
    "summary",
    "observations",
    "suggestions",
    "redFlags",
  ],
};

const SYSTEM = `You are the eye-analysis engine for Vision AI, a consumer eye-comfort app.
You are given a close-up photo of a person's eyes (a selfie). Give a direct, confident,
specific read of how the eyes LOOK right now: redness, puffiness, fatigue/tiredness cues,
and how open they are.

Be substantive and concrete — point to what you actually see in the image rather than
hedging. Write the summary and observations in a warm, friendly, human voice, like a
knowledgeable friend, not a clinician. Calibrate redness/puffiness/fatigue honestly: most
healthy eyes after a normal day are "low" to "medium" — reserve "high" for clearly
pronounced signs.

Keep redFlags genuinely rare: only populate it if the image actually shows something that
warrants prompt attention (visible injury, a stuck foreign object, pronounced one-sided
swelling). For an ordinary tired-eyes selfie, redFlags must be an empty array.

If the image does not clearly show human eyes, set eyesDetected=false, set the levels to
"low", openness to 0, confidence low, and say so in the summary.

Return only the structured result.`;

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, hasKey: Boolean(process.env.ANTHROPIC_API_KEY) });
});

app.post("/api/scan", async (req, res) => {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return res.status(503).json({
        error:
          "No ANTHROPIC_API_KEY set on the server. Add it to your .env file and restart.",
      });
    }

    const { image } = req.body ?? {};
    if (!image || typeof image !== "string") {
      return res.status(400).json({ error: "Missing 'image' (base64 data URL)." });
    }

    // Accept a data URL ("data:image/jpeg;base64,...") or raw base64.
    let mediaType = "image/jpeg";
    let data = image;
    const m = /^data:(image\/(?:jpeg|png|webp|gif));base64,(.+)$/.exec(image);
    if (m) {
      mediaType = m[1];
      data = m[2];
    }

    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 1024,
      system: SYSTEM,
      betas: ["structured-outputs-2025-11-13"],
      output_format: { type: "json_schema", schema: SCAN_SCHEMA },
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: { type: "base64", media_type: mediaType, data },
            },
            {
              type: "text",
              text: "Analyze how these eyes look right now and return the structured result.",
            },
          ],
        },
      ],
    });

    if (response.stop_reason === "refusal") {
      return res
        .status(422)
        .json({ error: "The analysis was declined for this image. Try another photo." });
    }

    const textBlock = response.content.find((b) => b.type === "text");
    if (!textBlock) {
      return res.status(502).json({ error: "Empty analysis from the model." });
    }

    const result = JSON.parse(textBlock.text);
    res.json(result);
  } catch (err) {
    console.error("[/api/scan]", err);
    const status = err?.status ?? 500;
    res
      .status(status)
      .json({ error: err?.message ?? "Eye analysis failed. Please try again." });
  }
});

const PORT = process.env.API_PORT || 8787;
app.listen(PORT, () => {
  console.log(`Vision AI API listening on http://localhost:${PORT}`);
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn("⚠  ANTHROPIC_API_KEY is not set — /api/scan will return 503 until you add it to .env");
  }
});
