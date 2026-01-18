export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST allowed" });
  }

  const { prompt, options } = req.body;
  const API_KEY = process.env.GEMINI_API_KEY;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-001:generateImages?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: {
            text: `${prompt}, ${options?.style || "Realistic"} style, ultra detailed, cinematic lighting`
          },
          imageSize: options?.size || 1024
        })
      }
    );

    const data = await response.json();

    if (!data.images || !data.images.length) {
      return res.status(500).json({ error: "No image generated", raw: data });
    }

    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
