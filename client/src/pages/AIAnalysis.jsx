import "./AIAnalysis.css";
import { auth } from "../firebase";
import { Navigate, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";

function AIAnalysis() {
  const navigate = useNavigate();

  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [loadingMessage, setLoadingMessage] = useState("");

  // Usage information
  const [usage, setUsage] = useState(null);

  // Daily limit modal
  const [showLimitModal, setShowLimitModal] = useState(false);

  if (!auth.currentUser) {
    return <Navigate to="/login" replace />;
  }

  // ===============================
  // LOAD USER USAGE
  // ===============================

  useEffect(() => {
    const loadUsage = async () => {
      try {
        const token = await auth.currentUser.getIdToken();

        const response = await fetch(
          "https://trading-website-production.up.railway.app/usage",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load usage.");
        }

        const data = await response.json();

        setUsage(data);
      } catch (error) {
        console.error("Usage loading error:", error);
      }
    };

    loadUsage();
  }, []);

  // ===============================
  // IMAGE SELECTION
  // ===============================

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setSelectedFile(file);
    setSelectedImage(URL.createObjectURL(file));
    setAnalysis(null);
  };

  // ===============================
  // ANALYZE CHART
  // ===============================

  const handleAnalyze = async () => {
    if (!selectedFile) {
      alert("Please upload a trading chart first.");
      return;
    }

    // Don't send unnecessary request if we already know
    // the user has reached their daily limit
    if (usage && usage.remaining <= 0) {
      setShowLimitModal(true);
      return;
    }

    setLoading(true);
    setLoadingMessage("📤 Uploading chart...");
    setAnalysis(null);

    try {
      const formData = new FormData();

      formData.append("chart", selectedFile);

      // Get logged-in user's Firebase ID token
      const token = await auth.currentUser.getIdToken();

      const response = await fetch(
        "https://trading-website-production.up.railway.app/analyze",
        {
          method: "POST",

          headers: {
            Authorization: `Bearer ${token}`,
          },

          body: formData,
        }
      );

      // ===============================
      // HANDLE SERVER ERRORS
      // ===============================

      if (!response.ok) {
        const errorData = await response.json();

        // User reached daily analysis limit
        if (errorData.error === "DAILY_LIMIT_REACHED") {
          setUsage({
            plan: errorData.plan,
            used: errorData.used,
            limit: errorData.limit,
            remaining: errorData.remaining,
          });

          setShowLimitModal(true);

          return;
        }

        // Gemini high demand
        if (errorData.error === "AI_HIGH_DEMAND") {
          throw new Error(
            "Our AI analysis service is currently experiencing high demand. Please try again in a moment."
          );
        }

        // Gemini API quota
        if (errorData.error === "AI_QUOTA_EXCEEDED") {
          throw new Error(
            "Our AI service has temporarily reached its capacity. Please try again later."
          );
        }

        throw new Error(
          errorData.message ||
            "Chart analysis failed. Please try again."
        );
      }

      setLoadingMessage(
        "🤖 Gemini AI is analyzing your chart..."
      );

      const data = await response.json();

      const parsed =
        typeof data.result === "string"
          ? JSON.parse(data.result)
          : data.result;

      setAnalysis(parsed);

      // Update usage counter with fresh data
      // returned by the backend
      if (data.usage) {
        setUsage(data.usage);
      }
    } catch (error) {
      console.error(error);

      alert(
        error.message ||
          "Chart analysis failed. Please try again."
      );
    } finally {
      setLoading(false);
      setLoadingMessage("");
    }
  };

  // ===============================
  // PAGE
  // ===============================

  return (
    <>
      <Navbar />

      <section className="ai-page">
        <div className="ai-box">
          <h1>Liquidity Precision AI</h1>

          <p>
            Upload a TradingView chart and receive an
            AI-powered Liquidity Precision Theory analysis.
          </p>

          {/* USAGE COUNTER */}

          {usage && (
            <div className="usage-card">
              <div className="usage-plan">
                {usage.plan === "pro"
                  ? "⭐ Pro Plan"
                  : "Free Plan"}
              </div>

              <div className="usage-numbers">
                <strong>
                  {usage.remaining}
                </strong>{" "}
                of {usage.limit} analyses remaining today
              </div>

              <div className="usage-progress">
                <div
                  className="usage-progress-fill"
                  style={{
                    width: `${
                      (usage.used / usage.limit) * 100
                    }%`,
                  }}
                />
              </div>
            </div>
          )}

          {!selectedImage ? (
            <div className="upload-box">
              <div className="upload-icon">📈</div>

              <h3>Upload TradingView Chart</h3>

              <p>
                Upload a screenshot of your TradingView chart.
              </p>

              <label
                htmlFor="chart-upload"
                className="upload-button"
              >
                Choose Chart
              </label>

              <input
                id="chart-upload"
                type="file"
                accept="image/*"
                className="file-input"
                onChange={handleImageChange}
              />
            </div>
          ) : (
            <div className="preview-container">
              <img
                src={selectedImage}
                alt="Chart Preview"
                className="chart-preview"
              />

              <label
                htmlFor="chart-upload"
                className="change-chart-btn"
              >
                🔄 Change Chart
              </label>

              <input
                id="chart-upload"
                type="file"
                accept="image/*"
                className="file-input"
                onChange={handleImageChange}
              />
            </div>
          )}

          <button
            className="analyze-btn"
            onClick={handleAnalyze}
            disabled={loading}
          >
            {loading ? "Analyzing..." : "Analyze Chart"}
          </button>

          {loading && (
            <div className="loading-status">
              {loadingMessage}
            </div>
          )}

          {analysis && !analysis.validChart && (
            <div className="analysis-result">
              <h2>❌ Invalid Image</h2>
              <p>
                {analysis.reason ||
                  analysis.message ||
                  "The uploaded image is not a trading chart."}
              </p>
            </div>
          )}

          {analysis && analysis.validChart && (
            <div className="analysis-result">
              <h2>
                📈 Liquidity Precision AI Analysis
              </h2>

              <div className="analysis-item">
                <h3>🟢 Market Bias</h3>
                <span className="bias-badge">
                  {analysis.bias}
                </span>
              </div>

              <div className="analysis-item">
                <h3>📊 Market Structure</h3>
                <p>{analysis.marketStructure}</p>
              </div>

              <div className="analysis-item">
                <h3>💧 Internal Liquidity</h3>
                <p>{analysis.internalLiquidity}</p>
              </div>

              <div className="analysis-item">
                <h3>🌊 External Liquidity</h3>
                <p>{analysis.externalLiquidity}</p>
              </div>

              <div className="analysis-item">
                <h3>🎯 Liquidity Sweep</h3>
                <p>{analysis.liquiditySweep}</p>
              </div>

              <div className="analysis-item">
                <h3>📦 Fair Value Gap</h3>
                <p>{analysis.fairValueGap}</p>
              </div>

              <div className="analysis-item">
                <h3>🏦 Order Block</h3>
                <p>{analysis.orderBlock}</p>
              </div>

              <div className="analysis-item">
                <h3>⚖️ Premium / Discount</h3>
                <p>{analysis.premiumDiscount}</p>
              </div>

              <div className="analysis-item">
                <h3>🎯 Entry</h3>
                <p>{analysis.entry}</p>
              </div>

              <div className="analysis-item">
                <h3>🛑 Stop Loss</h3>
                <p>{analysis.stopLoss}</p>
              </div>

              <div className="analysis-item">
                <h3>💰 Take Profit</h3>
                <p>{analysis.takeProfit}</p>
              </div>

              <div className="analysis-item">
                <h3>📊 Risk / Reward</h3>
                <p>{analysis.riskReward}</p>
              </div>

              <div className="analysis-item">
                <h3>✅ Trade Decision</h3>
                <p>{analysis.tradeDecision}</p>
              </div>

              <div className="analysis-item">
                <h3>⚠️ Biggest Risk</h3>
                <p>{analysis.biggestRisk}</p>
              </div>

              <div className="analysis-item">
                <h3>📝 Additional Notes</h3>
                <p>{analysis.notes}</p>
              </div>

              <div className="analysis-item">
                <h3>⭐ Confidence</h3>

                <div className="confidence-bar">
                  <div
                    className="confidence-fill"
                    style={{
                      width: `${analysis.confidence}%`,
                    }}
                  ></div>
                </div>

                <p>
                  {analysis.confidence}%
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* DAILY LIMIT MODAL */}

      {showLimitModal && (
        <div className="limit-modal-overlay">
          <div className="limit-modal">
            <div className="limit-modal-icon">
              ⚡
            </div>

            <h2>Daily Limit Reached</h2>

            <p>
              You've used all{" "}
              <strong>
                {usage?.limit || 3}
              </strong>{" "}
              of your free AI chart analyses for today.
            </p>

            <p className="limit-reset-text">
              Your free analyses will reset tomorrow.
            </p>

            <button
              className="upgrade-pro-btn"
              onClick={() => {
                setShowLimitModal(false);
                navigate("/pricing");
              }}
            >
              Upgrade to Pro
            </button>

            <button
              className="limit-close-btn"
              onClick={() =>
                setShowLimitModal(false)
              }
            >
              Maybe Later
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default AIAnalysis;