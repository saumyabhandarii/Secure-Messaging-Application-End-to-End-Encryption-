// client/crypto.js

let aesKey = null;

// RSA signing keys
let signingKeyPair = null;
let signingPublicKey = null;

/* =========================
   AES KEY GENERATION
========================= */
function generateAESKey() {
  aesKey = crypto.getRandomValues(new Uint8Array(32)); // AES-256
  return aesKey;
}

/* =========================
   RSA SIGNING KEYS
========================= */
async function generateSigningKeys() {
  signingKeyPair = await crypto.subtle.generateKey(
    {
      name: "RSASSA-PKCS1-v1_5",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256"
    },
    true,
    ["sign", "verify"]
  );

  signingPublicKey = signingKeyPair.publicKey;
}

/* =========================
   AES ENCRYPTION
========================= */
async function encryptMessageAES(message) {
  const iv = crypto.getRandomValues(new Uint8Array(12));

  const key = await crypto.subtle.importKey(
    "raw",
    aesKey,
    { name: "AES-GCM" },
    false,
    ["encrypt"]
  );

  const encrypted = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    new TextEncoder().encode(message)
  );

  return {
    iv: btoa(String.fromCharCode(...iv)),
    ciphertext: btoa(String.fromCharCode(...new Uint8Array(encrypted)))
  };
}

/* =========================
   NONCE GENERATION (REPLAY PROTECTION)
========================= */
function generateNonce() {
  return crypto.getRandomValues(new Uint8Array(16))
    .reduce((s, b) => s + b.toString(16).padStart(2, "0"), "");
}

/* =========================
   RSA DIGITAL SIGNATURE
========================= */
async function signMessage(payload) {
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    signingKeyPair.privateKey,
    new TextEncoder().encode(payload)
  );

  return btoa(String.fromCharCode(...new Uint8Array(signature)));
}

/* =========================
   VERIFY SIGNATURE
========================= */
async function verifySignature(payload, signature) {
  const signatureBytes = Uint8Array.from(
    atob(signature),
    c => c.charCodeAt(0)
  );

  return crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5",
    signingPublicKey,
    signatureBytes,
    new TextEncoder().encode(payload)
  );
}
