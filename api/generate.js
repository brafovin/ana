// Vercel serverless function: erzeugt Fragen mit der Anthropic API.
// Benötigt die Umgebungsvariable ANTHROPIC_API_KEY (Vercel → Settings → Environment Variables).
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST erforderlich' });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({ error: 'ANTHROPIC_API_KEY ist auf dem Server nicht gesetzt.' });
  const { prompt, images } = req.body || {};
  if (typeof prompt !== 'string' || !prompt || prompt.length > 20000) return res.status(400).json({ error: 'Ungültige Anfrage.' });
  const imgs = Array.isArray(images) ? images.slice(0, 8) : [];
  const content = imgs.map(d => ({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: String(d) } }));
  content.push({ type: 'text', text: prompt });
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5', max_tokens: 14000, messages: [{ role: 'user', content }] })
    });
    const j = await r.json();
    if (!r.ok) return res.status(502).json({ error: 'KI-Fehler: ' + ((j.error && j.error.message) || r.status) });
    res.status(200).json({ text: (j.content || []).map(c => c.text || '').join('') });
  } catch (e) {
    res.status(502).json({ error: 'KI nicht erreichbar.' });
  }
};
