const express = require("express");
const { sequelize, Track } = require("./database/setup");

const app = express();
app.use(express.json());

// Test database connection on startup
(async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully.");
  } catch (err) {
    console.error("Unable to connect to the database:", err);
  }
})();

// GET all tracks
app.get("/api/tracks", async (req, res) => {
  try {
    const tracks = await Track.findAll();
    res.json(tracks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET track by ID
app.get("/api/tracks/:id", async (req, res) => {
  try {
    const track = await Track.findByPk(req.params.id);
    if (!track) return res.status(404).json({ error: "Track not found" });
    res.json(track);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST new track
app.post("/api/tracks", async (req, res) => {
  try {
    const body = req.body || {};
    const { songTitle, artistName, albumName, genre, duration, releaseYear } = body;

    // Validate required fields
    if (!songTitle?.trim() || !artistName?.trim() || !albumName?.trim() || !genre?.trim() || !duration || !releaseYear) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const track = await Track.create(body);
    res.status(201).json(track);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// PUT update track
app.put("/api/tracks/:id", async (req, res) => {
  try {
    const track = await Track.findByPk(req.params.id);
    if (!track) return res.status(404).json({ error: "Track not found" });

    await track.update(req.body);
    res.json(track);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// DELETE track
app.delete("/api/tracks/:id", async (req, res) => {
  try {
    const deleted = await Track.destroy({ where: { trackId: req.params.id } });
    if (!deleted) return res.status(404).json({ error: "Track not found" });

    res.json({ message: "Track deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
