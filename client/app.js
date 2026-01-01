// client/app.js

const generateKeyBtn = document.getElementById("generateKeyBtn");
const encryptBtn = document.getElementById("encryptBtn");
const tamperBtn = document.getElementById("tamperBtn");
const verifyBtn = document.getElementById("verifyBtn");

const keyStatus = document.getElementById("keyStatus");
const encryptedKeyField = document.getElementById("encryptedKey");
const encryptedMessageField = document.getElementById("encryptedMessage");
const signatureStatus = document.getElementById("signatureStatus");

// =========================
// State
// =========================
let lastPayload = null;
let lastSignature = null;
let tamperedPayload = null;

// Replay protection
const usedNonces = new Set();
const MAX_TIME_WINDOW = 2 * 60 * 1000; // 2 minutes

/* =========================
   GENERATE KEYS
========================= */
generateKeyBtn.addEventListener("click", async () => {
  generateAESKey();
  await generateSigningKeys();

  keyStatus.textContent =
    "AES-256 session key and RSA signing keys generated securely.";
});

/* =========================
   ENCRYPT + SIGN + REPLAY PROTECTION
========================= */
encryptBtn.addEventListener("click", async () => {
  const message = document.getElementById("message").value;

  if (!message || !aesKey || !signingKeyPair) {
    alert("Generate keys and enter a message first.");
    return;
  }

  // Encrypt message
  const encrypted = await encryptMessageAES(message);

  // Replay protection fields
  const timestamp = Date.now();
  const nonce = generateNonce();

  const signedPayload = {
    encrypted,
    timestamp,
    nonce
  };

  // Sign full payload
  const signature = await signMessage(JSON.stringify(signedPayload));

  lastPayload = signedPayload;
  lastSignature = signature;
  tamperedPayload = null;

  encryptedKeyField.value =
    "AES session key encrypted using receiver's RSA public key";

  encryptedMessageField.value = JSON.stringify(
    { signedPayload, signature },
    null,
    2
  );

  signatureStatus.textContent =
    "Message encrypted, signed, and protected against replay attacks.";

  await fetch("http://localhost:3000/api/messages/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ signedPayload, signature })
  });

  alert("Encrypted message stored securely");
});

/* =========================
   TAMPERING ATTACK SIMULATION
========================= */
tamperBtn.addEventListener("click", () => {
  if (!lastPayload) {
    alert("Encrypt a message first.");
    return;
  }

  tamperedPayload = JSON.parse(JSON.stringify(lastPayload));

  // Modify ciphertext
  tamperedPayload.encrypted.ciphertext =
    tamperedPayload.encrypted.ciphertext.slice(0, -2) + "AA";

  encryptedMessageField.value = JSON.stringify(
    { signedPayload: tamperedPayload, signature: lastSignature },
    null,
    2
  );

  signatureStatus.textContent =
    "⚠️ Ciphertext tampered! Integrity compromised.";

  alert("Ciphertext tampered successfully!");
});

/* =========================
   VERIFY SIGNATURE + SOC LOGGING
========================= */
verifyBtn.addEventListener("click", async () => {
  if (!lastPayload || !lastSignature) {
    alert("Nothing to verify.");
    return;
  }

  const payload = tamperedPayload || lastPayload;

  // 1️⃣ Signature verification
  const isValid = await verifySignature(
    JSON.stringify(payload),
    lastSignature
  );

  if (!isValid) {
    logSecurityAlert({
      type: "INTEGRITY_VIOLATION",
      severity: "HIGH",
      description: "Digital signature verification failed. Ciphertext tampering detected.",
      metadata: {
        nonce: payload.nonce,
        timestamp: payload.timestamp
      }
    });

    signatureStatus.textContent =
      "❌ Signature verification FAILED (tampering detected)";
    return;
  }

  // 2️⃣ Timestamp freshness check
  const now = Date.now();
  if (Math.abs(now - payload.timestamp) > MAX_TIME_WINDOW) {
    logSecurityAlert({
      type: "STALE_MESSAGE",
      severity: "LOW",
      description: "Message rejected due to expired timestamp.",
      metadata: {
        timestamp: payload.timestamp
      }
    });

    signatureStatus.textContent =
      "❌ Replay detected (message expired)";
    return;
  }

  // 3️⃣ Nonce replay detection
  if (usedNonces.has(payload.nonce)) {
    logSecurityAlert({
      type: "REPLAY_ATTACK",
      severity: "MEDIUM",
      description: "Detected reuse of cryptographic nonce (replay attack).",
      metadata: {
        nonce: payload.nonce
      }
    });

    signatureStatus.textContent =
      "❌ Replay attack detected (nonce reused)";
    return;
  }

  usedNonces.add(payload.nonce);

  signatureStatus.textContent =
    "✅ Signature valid & replay protection passed";
});
