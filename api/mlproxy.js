const axios = require("axios");

module.exports = async (req, res) => {
  // cuma boleh POST
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, message: "method not allowed" });
  }

  const { role_id, zone_id } = req.body;

  if (!role_id || !zone_id) {
    return res.status(400).json({ ok: false, message: "missing role_id / zone_id" });
  }

  try {
    const response = await axios.post(
      "https://mlchecker.my.id/api/v1/secure-bind-x89A2k",
      {
        role_id,
        zone_id
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-Device-ID": "b0f4659528f092cf622cb78ec3bb5096",
          "User-Agent": "Mozilla/5.0"
        }
      }
    );

    res.status(200).json(response.data);

  } catch (err) {
    res.status(500).json({
      ok: false,
      error: err.response?.data || err.message
    });
  }
};