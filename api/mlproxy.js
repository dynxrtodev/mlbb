export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).json({
      ok: true,
      msg: "mlproxy ready"
    });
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
          "User-Agent": "Mozilla/5.0"
        },
        body: JSON.stringify({ role_id, zone_id })
      }
    );

    const text = await response.text();

    try {
      const json = JSON.parse(text);
      return res.status(200).json(json);
    } catch {
      return res.status(500).json({
        error: "Target returned HTML (likely Cloudflare block)",
        preview: text.substring(0, 200)
      });
    }

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
}
