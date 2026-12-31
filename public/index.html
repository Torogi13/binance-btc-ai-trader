const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const BASE = "https://data-api.binance.vision/api/v3";

app.use(express.static(path.join(__dirname, "public")));

async function getJSON(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error("Binance returned HTTP " + response.status);
  return response.json();
}

const average = list => list.reduce((a, b) => a + b, 0) / list.length;

app.get("/api/market", async (req, res) => {
  try {
    const [ticker, candles] = await Promise.all([
      getJSON(BASE + "/ticker/price?symbol=BTCUSDT"),
      getJSON(BASE + "/klines?symbol=BTCUSDT&interval=1h&limit=22")
    ]);

    // Drop the last candle because it is still forming
    const closes = candles.slice(0, -1).map(c => Number(c[4]));
    const fast = average(closes.slice(-9));
    const slow = average(closes.slice(-21));
    const gap = (fast - slow) / slow * 100;

    let signal = "HOLD";
    if (gap > 0.1) signal = "BUY";
    if (gap < -0.1) signal = "SELL";

    res.json({
      pair: "BTC/USDT",
      price: Number(ticker.price),
      signal,
      reason: `9h average is ${gap.toFixed(2)}% vs 21h average`,
      mode: "PAPER",
      liveTrading: false
    });
  } catch (error) {
    console.error("Market fetch failed:", error.message);
    res.status(503).json({ error: "Binance market data unavailable" });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("BTC AI Trader running on port " + PORT);
});
