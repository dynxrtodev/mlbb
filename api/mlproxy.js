export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).json({
      ok: true,
      msg: "ready"
    });
  }

  try {
    const { role_id, zone_id } = req.body || {};

    if (!role_id || !zone_id) {
      return res.status(400).json({
        error: "missing role_id or zone_id"
      });
    }

    const response = await fetch(
      "https://mlchecker.my.id/api/v1/secure-bind-x89A2k",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Device-ID": "b0f4659528f092cf622cb78ec3bb5096"
        },
        body: JSON.stringify({ role_id, zone_id })
      }
    );

    const data = await response.json();

    res.status(200).json(data);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
}
