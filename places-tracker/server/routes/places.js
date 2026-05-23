const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/", (req, res) => {
  const places = db.prepare("SELECT * FROM places ORDER BY date_visited DESC").all();
  res.json({ places });
});

router.get("/:id", (req, res) => {
  const place = db.prepare("SELECT * FROM places WHERE id = ?").get(req.params.id);
  if (!place) return res.status(404).json({ error: "Not found" });
  res.json({ place });
});

router.post("/", (req, res) => {
  const { name, date_visited, address, category = "other", notes = "", lat = null, lng = null } = req.body;
  if (!name || !date_visited || !address || !category) {
    return res.status(400).json({ error: "name, date_visited, address, and category are required" });
  }
  const info = db.prepare(
    `INSERT INTO places (name, date_visited, address, category, notes, lat, lng)
     VALUES (@name, @date_visited, @address, @category, @notes, @lat, @lng)`
  ).run({ name, date_visited, address, category, notes, lat, lng });
  const place = db.prepare("SELECT * FROM places WHERE id = ?").get(info.lastInsertRowid);
  res.status(201).json({ place });
});

router.put("/:id", (req, res) => {
  const existing = db.prepare("SELECT * FROM places WHERE id = ?").get(req.params.id);
  if (!existing) return res.status(404).json({ error: "Not found" });

  const allowed = ["name", "date_visited", "address", "category", "notes", "lat", "lng"];
  const updates = {};
  for (const key of allowed) {
    if (key in req.body) updates[key] = req.body[key];
  }
  if (Object.keys(updates).length === 0) {
    return res.json({ place: existing });
  }

  const setClauses = Object.keys(updates).map(k => `${k} = @${k}`).join(", ");
  db.prepare(`UPDATE places SET ${setClauses}, updated_at = datetime('now') WHERE id = @id`)
    .run({ ...updates, id: req.params.id });

  const place = db.prepare("SELECT * FROM places WHERE id = ?").get(req.params.id);
  res.json({ place });
});

router.delete("/:id", (req, res) => {
  db.prepare("DELETE FROM places WHERE id = ?").run(req.params.id);
  res.sendStatus(204);
});

module.exports = router;
