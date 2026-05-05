const express = require("express");
const axios = require("axios");
const app = express();

app.use(express.json());
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type,Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

app.all("/api/*", async (req, res) => {
  const path = req.path;
  const url = `https://cookes.flexcateringhq.com${path}`;
  try {
    const response = await axios({
      method: req.method,
      url,
      headers: {
        Authorization: req.headers.authorization,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      data: req.method !== "GET" ? req.body : undefined,
      params: req.query,
    });
    res.status(response.status).json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: err.message });
  }
});

app.get("/health", (req, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Cooksy proxy running on port ${PORT}`));
