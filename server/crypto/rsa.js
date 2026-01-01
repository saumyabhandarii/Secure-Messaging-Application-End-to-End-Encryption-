const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const keyDir = path.join(__dirname, "../keys");

if (!fs.existsSync(keyDir)) {
  fs.mkdirSync(keyDir, { recursive: true });
}

function generateRSAKeys(username) {
  const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
    modulusLength: 2048,
    publicKeyEncoding: {
      type: "spki",          // ✅ IMPORTANT
      format: "pem",
    },
    privateKeyEncoding: {
      type: "pkcs1",
      format: "pem",
    },
  });

  fs.writeFileSync(path.join(keyDir, `${username}_public.pem`), publicKey);
  fs.writeFileSync(path.join(keyDir, `${username}_private.pem`), privateKey);

  return publicKey;
}

module.exports = { generateRSAKeys };
