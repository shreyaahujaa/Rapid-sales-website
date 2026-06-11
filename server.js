const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Load products.json
const productsFile = path.join(__dirname, "products.json");
let products = [];

try {
  const raw = fs.readFileSync(productsFile, "utf8");
  products = JSON.parse(raw);
} catch (err) {
  console.error("Error reading products.json:", err);
  products = [];
}

// ✅ API routes
app.get("/products", (req, res) => {
  console.log("➡️ /products route was called");
  res.json(products);
});

app.post("/checkout", (req, res) => {
  console.log("Order received:", req.body);
  res.json({ message: "Order received successfully!" });
});

// ✅ Absolute path to frontend
const frontendPath = path.resolve(__dirname, "../frontend");

// ✅ Serve all static files (HTML, CSS, images, JS) from frontend
app.use(express.static(frontendPath));

// ✅ Default route → serve index.html from frontend
app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
