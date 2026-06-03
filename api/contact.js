const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || "alufar.simon@gmail.com";
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || "ALUFAR Website <onboarding@resend.dev>";

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function normalize(value = "") {
  return String(value).trim();
}

async function readBody(req) {
  if (req.body) return req.body;

  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "הפעולה אינה נתמכת." });
  }

  try {
    const body = await readBody(req);
    const name = normalize(body.name);
    const phone = normalize(body.phone);
    const email = normalize(body.email);
    const company = normalize(body.company);
    const type = normalize(body.type);
    const message = normalize(body.message);

    if (!name || !phone || !email) {
      return res.status(400).json({ ok: false, error: "נא למלא שם, טלפון ואימייל." });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ ok: false, error: "נא להזין כתובת אימייל תקינה." });
    }

    const fields = [
      ["שם מלא", name],
      ["טלפון", phone],
      ["אימייל", email],
      ["חברה", company || "-"],
      ["סוג פרויקט", type || "-"],
      ["הודעה", message || "-"]
    ];

    if (!process.env.RESEND_API_KEY) {
      return res.status(500).json({
        ok: false,
        error: "שירות שליחת המיילים עדיין לא הוגדר. יש להוסיף RESEND_API_KEY ב-Vercel."
      });
    }

    const text = fields.map(([label, value]) => `${label}: ${value}`).join("\n");
    const html = `
      <div dir="rtl" style="font-family:Arial,sans-serif;line-height:1.6;color:#1f1f1f">
        <h2 style="margin:0 0 18px">פנייה חדשה מאתר ALUFAR</h2>
        <table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:680px">
          ${fields.map(([label, value]) => `
            <tr>
              <td style="border-bottom:1px solid #e5ded3;font-weight:700;width:150px">${escapeHtml(label)}</td>
              <td style="border-bottom:1px solid #e5ded3">${escapeHtml(value)}</td>
            </tr>
          `).join("")}
        </table>
      </div>
    `;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `ALUFAR website lead - ${name}`,
        text,
        html
      })
    });

    if (!response.ok) {
      const details = await response.text();
      console.error("Resend error:", details);
      return res.status(502).json({ ok: false, error: "לא ניתן לשלוח את הפנייה כרגע. נסו שוב בעוד רגע." });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return res.status(500).json({ ok: false, error: "אירעה שגיאה בשליחה. נסו שוב בעוד רגע." });
  }
};
