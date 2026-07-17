import "./AIAnalysis.css";
import { auth } from "../firebase";
import { Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useState } from "react";

function AIAnalysis() {
  if (!auth.currentUser) {
    return <Navigate to="/login" replace />;
  }

  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [loadingMessage, setLoadingMessage] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setSelectedFile(file);
    setSelectedImage(URL.createObjectURL(file));
    setAnalysis(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      alert("Please upload a trading chart first.");
      return;
    }

    setLoading(true);
    setLoadingMessage("📤 Uploading chart...");
    setAnalysis(null);

    try {
      const formData = new FormData();
      formData.append("chart", selectedFile);

      const response = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Server Error");
      }

      setLoadingMessage("🤖 Gemini AI is analyzing your chart...");

      const data = await response.json();

      const parsed =
        typeof data.result === "string"
          ? JSON.parse(data.result)
          : data.result;

      setAnalysis(parsed);

    } catch (err) {
      console.error(err);
      alert("Analysis failed. Check your server terminal.");
    } finally {
      setLoading(false);
      setLoadingMessage("");
    }
  };

  return (
    <>
      <Navbar />

      <section className="ai-page">
        <div className="ai-box">
          <h1>Liquidity Precision AI</h1>

          <p>
            Upload a TradingView chart and receive an AI-powered
            Liquidity Precision Theory analysis.
          </p>

          {!selectedImage ? (
            <div className="upload-box">
              <div className="upload-icon">📈</div>

              <h3>Upload TradingView Chart</h3>

              <p>
                Upload a screenshot of your TradingView chart.
              </p>

              <label htmlFor="chart-upload" className="upload-button">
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
              <p>{analysis.message}</p>
            </div>
          )}

          {analysis && analysis.validChart && (
            <div className="analysis-result">

              <h2>📈 Liquidity Precision AI Analysis</h2>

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

                <p>{analysis.confidence}%</p>
              </div>

            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default AIAnalysis;