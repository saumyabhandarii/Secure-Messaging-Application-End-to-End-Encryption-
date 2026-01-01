const express = require("express");
const fs = require("fs");
const path = require("path");
const { generateRSAKeys } = require("../crypto/rsa");

const router = express.Router();
const keyDir = path.join(__dirname, "../keys");

/* Generate keys for a user */
router.post("/generate", (req, res) => {
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ error: "Username required" });
  }

  const publicKey = generateRSAKeys(username);
  res.json({ publicKey });
});

/* Fetch public key */
router.get("/public/:username", (req, res) => {
  const keyPath = path.join(keyDir, `${req.params.username}_public.pem`);

  if (!fs.existsSync(keyPath)) {
    return res.status(404).json({ error: "Public key not found" });
  }

  res.send(fs.readFileSync(keyPath, "utf-8"));
});

module.exports = router;
