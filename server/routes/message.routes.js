const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const storageDir = path.join(__dirname, "..", "storage");
const storagePath = path.join(storageDir, "messages.json");

/* Absolute safety checks */
try {
  if (!fs.existsSync(storageDir)) {
    fs.mkdirSync(storageDir, { recursive: true });
  }

  if (!fs.existsSync(storagePath)) {
    fs.writeFileSync(storagePath, "[]", "utf-8");
  }
} catch (err) {
  console.error("Storage initialization failed:", err);
}

/* POST encrypted message */
router.post("/send", (req, res) => {
  const { encryptedMessage, encryptedKey } = req.body;

  if (
    !encryptedMessage ||
    typeof encryptedMessage !== "object" ||
    typeof encryptedKey !== "string"
  ) {
    return res.status(400).json({ error: "Invalid encrypted payload" });
  }

  const messages = JSON.parse(fs.readFileSync(storagePath, "utf-8"));

  messages.push({
    timestamp: new Date().toISOString(),
    encryptedKey,
    encryptedMessage
  });

  fs.writeFileSync(storagePath, JSON.stringify(messages, null, 2));

  res.json({ status: "Encrypted message stored successfully" });
});

/* GET encrypted messages */
router.get("/all", (req, res) => {
  const messages = JSON.parse(fs.readFileSync(storagePath, "utf-8"));
  res.json(messages);
});

module.exports = router;
