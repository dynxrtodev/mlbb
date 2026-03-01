export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).json({ ok: true });
  }

  try {
    const { role_id, zone_id } = req.body || {};

    const response = await fetch(
      "https://mlchecker.my.id/api/v1/secure-bind-x89A2k",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Device-ID": "b0f4659528f092cf622cb78ec3bb5096",
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",
          "Accept": "application/json, text/plain, */*",
          "Origin": "https://mlchecker.my.id",
          "Referer": "https://mlchecker.my.id/"
        },
        body: JSON.stringify({ role_id, zone_id })
      }
    );

    const text = await response.text();
    if (text.startsWith("<!DOCTYPE")) {
      return res.status(403).json({
        error: "blocked by cloudflare",
        hint: "ip vercel keblok"
      });
    }

    res.status(200).send(text);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
    }
