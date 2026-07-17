import { useState } from "react";
import Navbar from "../components/Navbar";
import "./Markets.css";
import { AdvancedRealTimeChart } from "react-ts-tradingview-widgets";

function Markets() {
  const [symbol, setSymbol] = useState("OANDA:XAUUSD");

  return (
    <>
      <Navbar />

      <section className="markets-page">
        <h1>Live Markets</h1>

        <p className="markets-subtitle">
          Monitor live market movements across Gold, Forex and Crypto.
        </p>

        <div className="market-tabs">
          <button onClick={() => setSymbol("OANDA:XAUUSD")}>
            XAU/USD
          </button>

          <button onClick={() => setSymbol("OANDA:EURUSD")}>
            EUR/USD
          </button>

          <button onClick={() => setSymbol("BINANCE:BTCUSDT")}>
            BTC/USD
          </button>

          <button onClick={() => setSymbol("OANDA:NAS100USD")}>
            NASDAQ
          </button>
        </div>

        <div className="chart-container">
          <AdvancedRealTimeChart
            key={symbol}
            symbol={symbol}
            theme="dark"
            width="100%"
            height={700}
            autosize
          />
        </div>
      </section>
    </>
  );
}

export default Markets;