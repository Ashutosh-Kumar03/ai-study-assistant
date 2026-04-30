import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.post("/summarize", async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Text is required" });
  }

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: `Summarize these study notes in simple bullet points:\n\n${text}`
      })
    });

    const data = await response.json();

    console.log("OpenAI response:", JSON.stringify(data, null, 2));

    if (data.error) {
      return res.status(500).json({
        error: data.error.message
      });
    }

    const summary = data.output_text || "No summary generated.";

    res.json({ summary });

  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(5001, () => {
  console.log("Server running on port 5001");
});