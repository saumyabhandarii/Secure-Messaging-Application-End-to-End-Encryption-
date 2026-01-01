const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

// 1️⃣ Load encrypted message
const messages = JSON.parse(
  fs.readFileSync(path.join(__dirname, "storage/messages.json"), "utf-8")
);

// Latest message uthate hain
const lastMessage = messages[messages.length - 1];

const encryptedAESKeyBase64 = lastMessage.encryptedKey;
const { iv, ciphertext } = lastMessage.encryptedMessage;

// 2️⃣ Load RSA private key
const privateKey = fs.readFileSync(
  path.join(__dirname, "keys/alice_private.pem"),
  "utf-8"
);

// 3️⃣ RSA decrypt AES key
const aesKey = crypto.privateDecrypt(
  {
    key: privateKey,
    padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
    oaepHash: "sha256",
  },
  Buffer.from(encryptedAESKeyBase64, "base64")
);

// 4️⃣ AES decrypt message
const decipher = crypto.createDecipheriv(
  "aes-256-gcm",
  aesKey,
  Buffer.from(iv, "base64")
);

// GCM auth tag last 16 bytes hote hain
const encryptedBuffer = Buffer.from(ciphertext, "base64");
const authTag = encryptedBuffer.slice(encryptedBuffer.length - 16);
const encryptedText = encryptedBuffer.slice(0, encryptedBuffer.length - 16);

decipher.setAuthTag(authTag);

let decrypted = decipher.update(encryptedText, null, "utf8");
decrypted += decipher.final("utf8");

console.log("\n🔓 DECRYPTED MESSAGE:");
console.log(decrypted);
