export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "GEMINI_API_KEY is not configured on the server." });
  }

  try {
    const { message, lang } = req.body || {};
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Invalid message" });
    }

    const systemPrompt = lang === "ar"
      ? "أنت المساعد الذكي اللطيف في عالم حبيبة. أجب بلطف وإبداع باللغة العربية."
      : "You are HABIBA's warm, creative Smart Assistant. Reply kindly and concisely in English.";

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${systemPrompt}\n\nUser: ${message}` }] }]
        })
      }
    );

    if (!response.ok) {
      return res.status(502).json({ error: "Upstream AI error" });
    }

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "✨";
    return res.status(200).json({ reply });
  } catch {
    return res.status(500).json({ error: "Internal server error" });
  }
}
