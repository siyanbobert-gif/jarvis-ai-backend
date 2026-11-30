
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("JARVIS AI backend is online.");
});

app.get("/health", (req, res) => {
  res.json({ status: "online", assistant: "JARVIS" });
});

app.post("/tts", async (req, res) => {
  try {
    const apiKey = process.env.FISH_API_KEY;
    const { text } = req.body;

    if (!apiKey) {
      return res.status(500).json({ error: "Fish Audio key not configured" });
    }

    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    const response = await fetch("https://api.fish.audio/v1/tts", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "model": "s2.1-pro-free"
      },
      body: JSON.stringify({ text, format: "mp3" })
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: "Fish Audio request failed" });
    }

    res.setHeader("Content-Type", "audio/mpeg");
    res.send(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`JARVIS running on port ${PORT}`));
