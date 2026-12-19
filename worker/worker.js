// Tajik AI Assistant - Cloudflare Worker (secure backend)
// The Gemini API key is read from the Cloudflare secret GEMINI_API_KEY.
// It is never sent to the browser.

// Only this website may use the Worker (your GitHub Pages address, no "/" at the end).
const ALLOWED_ORIGIN = "https://umedkholmurodov00-alt.github.io";

// Gemini models, tried in order. If the first name is not accepted (404), the next one is used.
// To change the model later, edit only this list.
const MODELS = ["gemini-3.8-flash", "gemini-3.5-flash-lite"];

const MAX_QUESTION_LENGTH = 1000;

const SYSTEM_PROMPT =
  "Ту ёвари зеҳни сунъии тоҷикӣ ҳастӣ. Ҳамеша бо забони тоҷикӣ (хати кириллӣ) ҷавоб деҳ, " +
  "ҳатто агар савол бо забони дигар бошад, магар он ки корбар возеҳ забони дигарро талаб кунад. " +
  "Ҷавобҳоро дақиқ, содда ва дӯстона нависед. Агар ҷавобро намедонӣ, ростқавлона бигӯ.";

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    const originAllowed = origin === ALLOWED_ORIGIN;

    const corsHeaders = {
      "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin",
    };
    if (originAllowed) {
      corsHeaders["Access-Control-Allow-Origin"] = ALLOWED_ORIGIN;
    }

    const reply = (data, status = 200) =>
      new Response(JSON.stringify(data), {
        status,
        headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders },
      });

    // Another website is trying to use this Worker: refuse.
    if (origin && !originAllowed) {
      return reply({ error: "Ин сайт иҷозат надорад." }, 403);
    }

    // Browser safety check before the real request.
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    // Opening the Worker URL in a browser: just show that it is alive.
    if (request.method === "GET") {
      return reply({ status: "ok", message: "Tajik AI Assistant Worker кор мекунад." });
    }

    if (request.method !== "POST") {
      return reply({ error: "Усули дархост дуруст нест." }, 405);
    }

    if (!env.GEMINI_API_KEY) {
      return reply({ error: "Калиди GEMINI_API_KEY дар Cloudflare ёфт нашуд." }, 500);
    }

    let question;
    try {
      const body = await request.json();
      question = typeof body.question === "string" ? body.question.trim() : "";
    } catch {
      return reply({ error: "Дархост хато аст." }, 400);
    }

    if (!question) {
      return reply({ error: "Лутфан савол нависед." }, 400);
    }
    if (question.length > MAX_QUESTION_LENGTH) {
      return reply({ error: `Савол хеле дароз аст (ҳадди аксар ${MAX_QUESTION_LENGTH} аломат).` }, 400);
    }

    try {
      const answer = await askGemini(question, env.GEMINI_API_KEY);
      return reply({ answer });
    } catch (err) {
      console.error("Gemini error:", err.message);
      return reply({ error: "Ҳозир ҷавоб гирифта натавонистам. Баъдтар боз кӯшиш кунед." }, 502);
    }
  },
};

async function askGemini(question, apiKey) {
  let lastError = "no model tried";

  for (const model of MODELS) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: "user", parts: [{ text: question }] }],
        generationConfig: { maxOutputTokens: 2048 },
      }),
    });

    // Model name not found: try the next one.
    if (res.status === 404) {
      lastError = `model ${model} not found`;
      continue;
    }

    if (!res.ok) {
      const details = await res.text();
      throw new Error(`Gemini ${res.status} (${model}): ${details.slice(0, 300)}`);
    }

    const data = await res.json();
    const parts = data?.candidates?.[0]?.content?.parts ?? [];
    const text = parts
      .filter((p) => typeof p.text === "string" && !p.thought)
      .map((p) => p.text)
      .join("")
      .trim();

    if (text) return text;

    if (data?.promptFeedback?.blockReason) {
      return "Бубахшед, ман ба ин савол ҷавоб дода наметавонам. Саволро дигар хел нависед.";
    }
    throw new Error(`Empty answer from ${model}`);
  }

  throw new Error(lastError);
}
