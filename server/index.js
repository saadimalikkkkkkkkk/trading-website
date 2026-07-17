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

app.post("/analyze", upload.single("chart"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: "No image uploaded.",
      });
    }
console.log("Uploaded file:");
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

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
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

    fs.unlinkSync(req.file.path);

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

if (error.stack) {
  console.error(error.stack);
}

    if (req.file) {
      try {
        fs.unlinkSync(req.file.path);
      } catch {}
    }

    res.status(500).json({
      error: error.message,
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});