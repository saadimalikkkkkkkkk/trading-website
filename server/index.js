import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Wait function for automatic retries
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Gemini request with automatic retry
async function analyzeWithRetry(requestData, maxRetries = 3) {
  let lastError;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`🤖 Gemini attempt ${attempt}/${maxRetries}`);

      const response = await ai.models.generateContent(requestData);

      console.log("✅ Gemini analysis successful");

      return response;
    } catch (error) {
      lastError = error;

      console.error(`❌ Gemini attempt ${attempt} failed:`);
      console.error(error.message);

      // Check if Gemini is overloaded / temporarily unavailable
      const isTemporaryError =
        error.status === 503 ||
        error.message?.includes('"code":503') ||
        error.message?.includes("high demand") ||
        error.message?.includes("UNAVAILABLE");

      // Don't retry permanent errors
      if (!isTemporaryError) {
        throw error;
      }

      // If we've used all retries, stop
      if (attempt === maxRetries) {
        throw error;
      }

      // Retry delays:
      // Attempt 1 fails -> wait 2 seconds
      // Attempt 2 fails -> wait 4 seconds
      const delay = attempt * 2000;

      console.log(`⏳ Gemini busy. Retrying in ${delay / 1000} seconds...`);

      await sleep(delay);
    }
  }

  throw lastError;
}

app.post("/analyze", upload.single("chart"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: "No image uploaded.",
      });
    }

    console.log("📤 Uploaded file:");
    console.log(req.file);

    const imageBytes = fs.readFileSync(req.file.path);

    const prompt = `
You are an elite ICT and Liquidity Precision Theory trader.

Analyze ONLY the chart image provided.

If the image is not a financial trading chart, return:

{
  "validChart": false,
  "reason": "The uploaded image is not a trading chart."
}

Otherwise return ONLY valid JSON.

Do NOT use markdown.
Do NOT wrap in \`\`\`.
Do NOT explain anything.

Return exactly this structure:

{
  "validChart": true,
  "bias": "",
  "marketStructure": "",
  "internalLiquidity": "",
  "externalLiquidity": "",
  "liquiditySweep": "",
  "fairValueGap": "",
  "orderBlock": "",
  "premiumDiscount": "",
  "entry": "",
  "stopLoss": "",
  "takeProfit": "",
  "riskReward": "",
  "tradeDecision": "",
  "biggestRisk": "",
  "notes": "",
  "confidence": 0
}

Instructions:

- Determine Bullish, Bearish or Neutral bias.
- Explain market structure.
- Identify internal liquidity.
- Identify external liquidity.
- Identify liquidity sweeps.
- Identify Fair Value Gaps.
- Identify Order Blocks.
- State whether price is in Premium or Discount.
- Suggest a high probability entry.
- Suggest stop loss.
- Suggest take profit.
- Calculate approximate Risk Reward.
- Decide whether the trade should be taken.
- Mention the biggest risk.
- Provide short notes.
- Give a confidence score between 0 and 100.

Return JSON ONLY.
`;

    // Use automatic retry instead of calling Gemini directly
    const response = await analyzeWithRetry({
      model: "gemini-3.1-flash-lite",
      contents: {
        parts: [
          {
            text: prompt,
          },
          {
            inlineData: {
              mimeType: req.file.mimetype,
              data: imageBytes.toString("base64"),
            },
          },
        ],
      },
    });

    // Delete uploaded image
    if (fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    let text = response.text.trim();

    // Remove markdown if Gemini accidentally adds it
    text = text.replace(/```json/g, "");
    text = text.replace(/```/g, "").trim();

    // Validate JSON
    JSON.parse(text);

    res.json({
      result: text,
    });

  } catch (error) {
    console.error("FULL ERROR:");
    console.error(error);

    // Delete uploaded image if it still exists
    if (req.file && fs.existsSync(req.file.path)) {
      try {
        fs.unlinkSync(req.file.path);
      } catch {}
    }

    // Detect Gemini high-demand / 503 errors
    const isHighDemand =
      error.status === 503 ||
      error.message?.includes('"code":503') ||
      error.message?.includes("high demand") ||
      error.message?.includes("UNAVAILABLE");

    if (isHighDemand) {
      return res.status(503).json({
        error: "AI_HIGH_DEMAND",
        message:
          "Our AI analysis service is currently experiencing high demand. Please try again in a moment.",
      });
    }

    // Other server errors
    res.status(500).json({
      error: "ANALYSIS_FAILED",
      message: "The chart analysis failed. Please try again.",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});