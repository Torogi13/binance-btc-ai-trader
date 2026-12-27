
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/market", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT"
    );

    if (!response.ok) throw new Error("Binance unavailable");

    const data = await response.json();

    res.json({
      pair: "BTC/USDT",
      price: Number(data.price),
      mode: "PAPER",
      liveTrading: false
    });
  } catch (error) {
    res.status(503).json({
      error: "Market data unavailable"
    });
  }
});

app.listen(PORT, () => {
  console.log("BTC AI Trader running on port " + PORT);
});
