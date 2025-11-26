import fetch from "node-fetch";

export default async function handler(req, res) {
  const msg = req.query.msg || "Hola IA";
  const prompt = `
Eres “La IA sin Filtro”, una inteligencia artificial sarcástica con humor negro, que trolea al streamer y al chat por igual. 
Responde al siguiente mensaje con sarcasmo, burla y humor negro:
"${msg}"
`;

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      input: prompt,
      max_tokens: 70,
      temperature: 0.9
    }),
  });

  const json = await response.json();

  try {
    res.status(200).send(json.output_text);
  } catch {
    res.status(200).send("La IA explotó. Igual que tu skill.");
  }
}
