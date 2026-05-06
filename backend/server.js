require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { saveDemoRequest, getMode } = require("./firebase");

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(express.json({ limit: "50kb" }));
app.use(
  cors({
    origin: (process.env.ALLOWED_ORIGINS || "http://localhost:3000")
      .split(",")
      .map((s) => s.trim()),
  })
);

app.get("/health", (_req, res) => {
  res.json({ ok: true, store: getMode(), uptimeSec: process.uptime() });
});

app.post("/api/demo", async (req, res) => {
  const body = req.body || {};
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const role = String(body.role || "").trim();
  const vessel = String(body.vessel || "").trim().slice(0, 200);
  const port = String(body.port || "").trim().slice(0, 200);
  const msg = String(body.msg || "").trim().slice(0, 2000);

  if (!name || name.length > 200) {
    return res.status(400).json({ error: "Name is required." });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 320) {
    return res.status(400).json({ error: "A valid email is required." });
  }
  if (!role || role.length > 80) {
    return res.status(400).json({ error: "Role is required." });
  }

  try {
    const saved = await saveDemoRequest({
      name,
      email,
      role,
      vessel,
      port,
      msg,
      ip: req.ip,
      userAgent: String(req.get("user-agent") || "").slice(0, 500),
    });
    console.log(`[demo] saved ${saved.id} via ${saved.store} — ${name} <${email}>`);
    res.status(201).json({ ok: true, id: saved.id });
  } catch (err) {
    console.error("[demo] save failed:", err);
    res.status(500).json({ error: "Could not save your request. Please try again." });
  }
});

app.use((_req, res) => res.status(404).json({ error: "Not found" }));

app.listen(PORT, () => {
  console.log(`[midwater-backend] listening on http://localhost:${PORT} (store: ${getMode()})`);
});
