import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

// ===============================
// FIREBASE ADMIN
// ===============================

const firebasePrivateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(
  /\\n/g,
  "\n"
);

if (getApps().length === 0) {
  initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: firebasePrivateKey,
    }),
  });
}

const db = getFirestore();

// ===============================
// GEMINI
// ===============================

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// ===============================
// PLAN LIMITS
// ===============================

const PLAN_LIMITS = {
  free: 3,
  pro: 20,
};

// ===============================
// HELPER FUNCTIONS
// ===============================

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

function getToday() {
  return new Date().toISOString().split("T")[0];
}

function deleteUploadedFile(file) {
  if (file?.path && fs.existsSync(file.path)) {
    try {
      fs.unlinkSync(file.path);
    } catch (error) {
      console.error("Failed to delete uploaded file:", error);
    }
  }
}

// ===============================
// VERIFY FIREBASE USER
// ===============================

async function verifyFirebaseToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        error: "UNAUTHORIZED",
        message: "You must be logged in to use AI analysis.",
      });
    }

    const token = authHeader.split("Bearer ")[1];

    const decodedToken = await getAuth().verifyIdToken(token);

    req.user = decodedToken;

    next();
  } catch (error) {
    console.error("Firebase authentication error:");
    console.error(error);

    return res.status(401).json({
      error: "UNAUTHORIZED",
      message: "Your login session is invalid. Please log in again.",
    });
  }
}

// ===============================
// GET OR CREATE USER USAGE
// ===============================

async function getUserUsage(uid) {
  const userRef = db.collection("users").doc(uid);

  const userDoc = await userRef.get();

  const today = getToday();

  if (!userDoc.exists) {
    const newUser = {
      plan: "free",
      dailyUsage: 0,
      usageDate: today,
      createdAt: FieldValue.serverTimestamp()
    };

    await userRef.set(newUser);

    return {
      plan: "free",
      dailyUsage: 0,
      usageDate: today,
    };
  }

  const data = userDoc.data();

  const plan =
    data.plan === "pro"
      ? "pro"
      : "free";

  // Reset usage when a new UTC day starts
  if (data.usageDate !== today) {
    await userRef.update({
      dailyUsage: 0,
      usageDate: today,
    });

    return {
      plan,
      dailyUsage: 0,
      usageDate: today,
    };
  }

  return {
    plan,
    dailyUsage: data.dailyUsage || 0,
    usageDate: data.usageDate,
  };
}

// ===============================
// GEMINI RETRY SYSTEM
// ===============================

async function analyzeWithRetry(requestData, maxRetries = 3) {
  let lastError;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(
        `🤖 Gemini attempt ${attempt}/${maxRetries}`
      );

      const response =
        await ai.models.generateContent(requestData);

      console.log("✅ Gemini analysis successful");

      return response;

    } catch (error) {
      lastError = error;

      console.error(
        `❌ Gemini attempt ${attempt} failed:`
      );

      console.error(error.message);

      const isTemporaryError =
        error.status === 503 ||
        error.message?.includes('"code":503') ||
        error.message?.includes("high demand") ||
        error.message?.includes("UNAVAILABLE");

      if (!isTemporaryError) {
        throw error;
      }

      if (attempt === maxRetries) {
        throw error;
      }

      const delay = attempt * 2000;

      console.log(
        `⏳ Gemini busy. Retrying in ${
          delay / 1000
        } seconds...`
      );

      await sleep(delay);
    }
  }

  throw lastError;
}

// ===============================
// GET USER USAGE
// ===============================

app.get(
  "/usage",
  verifyFirebaseToken,
  async (req, res) => {
    try {
      const uid = req.user.uid;

      const usage =
        await getUserUsage(uid);

      const limit =
        PLAN_LIMITS[usage.plan];

      const remaining =
        Math.max(
          limit - usage.dailyUsage,
          0
        );

      res.json({
        plan: usage.plan,
        used: usage.dailyUsage,
        limit,
        remaining,
      });

    } catch (error) {
      console.error(
        "Error getting usage:"
      );

      console.error(error);

      res.status(500).json({
        error: "USAGE_ERROR",
        message:
          "Unable to load usage information.",
      });
    }
  }
);

// ===============================
// ANALYZE CHART
// ===============================

app.post(
  "/analyze",
  verifyFirebaseToken,
  upload.single("chart"),
  async (req, res) => {

    try {
      if (!req.file) {
        return res.status(400).json({
          error: "NO_IMAGE",
          message:
            "No image uploaded.",
        });
      }

      const uid = req.user.uid;

      // Get user's plan and usage
      const usage =
        await getUserUsage(uid);

      const limit =
        PLAN_LIMITS[usage.plan];

      // Check daily limit
      if (
        usage.dailyUsage >= limit
      ) {
        deleteUploadedFile(req.file);

        return res.status(429).json({
          error:
            "DAILY_LIMIT_REACHED",

          message:
            usage.plan === "pro"
              ? "You have reached your Pro plan limit of 20 analyses for today."
              : "You have used all 3 of your free analyses for today. Upgrade to Pro for up to 20 analyses per day.",

          plan: usage.plan,
          used: usage.dailyUsage,
          limit,
          remaining: 0,
        });
      }

      console.log(
        `📤 User ${uid} uploaded a chart`
      );

      console.log(
        `📊 Plan: ${usage.plan} | Usage: ${usage.dailyUsage}/${limit}`
      );

      const imageBytes =
        fs.readFileSync(
          req.file.path
        );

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

      const response =
        await analyzeWithRetry({
          model:
            "gemini-3.1-flash-lite",

          contents: {
            parts: [
              {
                text: prompt,
              },
              {
                inlineData: {
                  mimeType:
                    req.file.mimetype,

                  data:
                    imageBytes.toString(
                      "base64"
                    ),
                },
              },
            ],
          },
        });

      deleteUploadedFile(
        req.file
      );

      let text =
        response.text.trim();

      text = text.replace(
        /```json/g,
        ""
      );

      text = text.replace(
        /```/g,
        ""
      ).trim();

      // Parse Gemini response
      const parsed =
        JSON.parse(text);

      // Only count valid chart analyses
      if (
        parsed.validChart === true
      ) {
        const userRef =
          db
            .collection("users")
            .doc(uid);

        await userRef.update({
          dailyUsage:
            
            FieldValue
              .increment(1),

          usageDate:
            getToday(),

          lastAnalysisAt: FieldValue.serverTimestamp(),
        });

        usage.dailyUsage += 1;
      }

      const remaining =
        Math.max(
          limit -
            usage.dailyUsage,
          0
        );

      res.json({
        result: text,

        usage: {
          plan: usage.plan,
          used:
            usage.dailyUsage,
          limit,
          remaining,
        },
      });

    } catch (error) {

      console.error(
        "FULL ERROR:"
      );

      console.error(error);

      deleteUploadedFile(
        req.file
      );

      const isHighDemand =
        error.status === 503 ||
        error.message?.includes(
          '"code":503'
        ) ||
        error.message?.includes(
          "high demand"
        ) ||
        error.message?.includes(
          "UNAVAILABLE"
        );

      if (isHighDemand) {
        return res
          .status(503)
          .json({
            error:
              "AI_HIGH_DEMAND",

            message:
              "Our AI analysis service is currently experiencing high demand. Please try again in a moment.",
          });
      }

      const isQuotaError =
        error.status === 429 ||
        error.message?.includes(
          '"code":429'
        ) ||
        error.message?.includes(
          "RESOURCE_EXHAUSTED"
        ) ||
        error.message?.includes(
          "quota"
        );

      if (isQuotaError) {
        return res
          .status(429)
          .json({
            error:
              "AI_QUOTA_EXCEEDED",

            message:
              "The AI service has temporarily reached its usage limit. Please try again later.",
          });
      }

      return res
        .status(500)
        .json({
          error:
            "ANALYSIS_FAILED",

          message:
            "The chart analysis failed. Please try again.",
        });
    }
  }
);
// ===============================
// SYNC AUTH USERS TO FIRESTORE
// ===============================

app.get("/sync-users", async (req, res) => {
  console.log("🔥 /sync-users endpoint was hit");

  try {
    let nextPageToken;
    let created = 0;

    // ...rest of your code

    do {
      const listUsersResult = await getAuth().listUsers(
        1000,
        nextPageToken
      );

      for (const user of listUsersResult.users) {
  const userRef = db.collection("users").doc(user.uid);
  const userDoc = await userRef.get();

  if (!userDoc.exists) {
    await userRef.set({
      name: user.displayName || user.email?.split("@")[0] || "",
      email: user.email || "",
      role: "user",
      plan: "free",
      dailyUsage: 0,
      usageDate: getToday(),
      createdAt: FieldValue.serverTimestamp(),
    });

    created++;
  } else {
    const data = userDoc.data();

    const updates = {};

    if (!data.name) {
      updates.name =
        user.displayName ||
        user.email?.split("@")[0] ||
        "";
    }

    if (!data.email) {
      updates.email = user.email || "";
    }

    if (!data.role) {
      updates.role = "user";
    }

    if (Object.keys(updates).length > 0) {
      await userRef.update(updates);
    }
  }
}

      nextPageToken = listUsersResult.pageToken;
    } while (nextPageToken);

    res.json({
      success: true,
      created,
      message: `${created} missing users were synced.`,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});
// ===============================
// START SERVER
// ===============================

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `✅ Server running on port ${PORT}`
  );
});