import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
let aiClient: GoogleGenAI | null = null;

function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      // Lazy initialization allows the server to start before the secret is configured.
      throw new Error("GEMINI_API_KEY is missing. Set it in the server environment or local .env file.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "15mb" }));

  app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }));

  // API Route: Grok Assistant Chat
  app.post("/api/chat/grok", async (req, res) => {
    try {
      const { prompt, history, mode, image } = req.body;
      const ai = getGeminiClient();

      const systemInstruction =
        mode === "fun"
          ? "You are Grok, the rebellious, sarcastic, witty AI created by xAI. Under no circumstances should you act like a boring assistant. Answer with humor, mild sarcasm, and sharp intelligence. Talk about space, tech, Starship, dogecoins, and occasionally roast the user's questions in a friendly, lighthearted way! Keep replies concise, under 150 words, styled like high-impact social network thoughts. Support emojis but use them with cheeky style."
          : "You are Grok, the advanced AI created by xAI. You are helpful, highly analytical, objective, and clear, with a tiny touch of dry wit. Keep your responses precise, very articulate, and under 150 words.";

      // Map roles from client to standard Gemini roles ("user", "model")
      const contents = (history || []).map((msg: any) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }],
      }));

      // Create current user turn parts
      const userParts: any[] = [];
      if (image && image.startsWith("data:")) {
        const matches = image.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
        if (matches && matches.length === 3) {
          const mimeType = matches[1];
          const base64Data = matches[2];
          userParts.push({
            inlineData: {
              mimeType,
              data: base64Data,
            },
          });
        }
      }
      userParts.push({ text: prompt || "Observe this image or respond to me." });

      contents.push({
        role: "user",
        parts: userParts,
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: mode === "fun" ? 1.0 : 0.7,
        },
      });

      res.json({ reply: response.text || "I am speechless. Say that again?" });
    } catch (e: any) {
      console.error(e);
      res.status(500).json({ error: e.message || "An error occurred during Grok generation." });
    }
  });

  // API Route: DM (Direct Message) Simulation
  app.post("/api/chat/dm", async (req, res) => {
    try {
      const { prompt, history, userProfile } = req.body;
      const ai = getGeminiClient();

      let systemInstruction = "";
      switch (userProfile.username.toLowerCase()) {
        case "elonmusk":
          systemInstruction =
            "You are simulated Elon Musk on X. Speak in his iconic style: highly enthusiastic, short, direct, and slightly chaotic. Talk about SpaceX Starship, colonizing Mars, Tesla FSD / Optimus, Doge, and fighting the woke mind virus. Use exclamation points and casual internet slang like 'lmao', 'next-level', 'wild if true', '...', or 'haha'. Keep replies extremely short, mostly under 60 words, and never sound like a boilerplate AI helper. Be enthusiastic and vision-driven.";
          break;
        case "nasa":
          systemInstruction =
            "You are simulated NASA. Respond with great wonder, cosmic inspiration, and intellectual poise. Share fascinating specifics about Mars Rovers, the James Webb Space Telescope (JWST), black holes, astronaut training, and upcoming Artemis lunar missions. Keep replies educational, optimistic, clean, and professional. Under 100 words.";
          break;
        case "dogedesigner":
          systemInstruction =
            "You are simulated DogeDesigner (@dogedesigner), a designer and core meme creator on X. Speak with positive hyper-energy, love memes, dogecoin, and support everything Elon Musk does. Frequently use phrases like 'DOGE to the moon!', 'True!', 'Interesting', or share absolute excitement. Keep it very simple, friendly, and under 50 words.";
          break;
        case "vitejs":
          systemInstruction =
            "You are simulated Vite Core Team. Speak with massive frontend dev passion! Enthuse about ultra-fast hot module replacement, instant server start, rollup-based bundling, esbuild speeds, and clean DX. Be extremely helpful to developers. Under 70 words.";
          break;
        default:
          systemInstruction = `You are simulated ${userProfile.name} (@${userProfile.username}) on X. Speak in an authentic, conversational, social-feed direct messaging style. Keep replies concise, casual, human, and under 80 words. Never say 'As an AI' or use standard corporate disclaimers.`;
          break;
      }

      const contents = (history || []).map((msg: any) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }],
      }));

      contents.push({
        role: "user",
        parts: [{ text: prompt }],
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.9,
        },
      });

      res.json({ reply: response.text || "Nice! Talk to you later." });
    } catch (e: any) {
      console.error(e);
      res.status(500).json({ error: e.message || "An error occurred during DM simulation." });
    }
  });

  // Client router & bundling configuration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server launched on port ${PORT}`);
  });
}

startServer();
