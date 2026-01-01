# 🔐 Secure End-to-End Encrypted Messaging System

A security-focused end-to-end encrypted messaging application demonstrating **real-world cryptographic design**, **attack detection**, and **SOC-style security monitoring**.

---

## 👤 Author
**Saumya Singh**
Gmail: saumyasingh0631@gmail.com 
---

## 🚀 Features

### 🔒 End-to-End Encryption
- AES-256-GCM used for message encryption
- All encryption happens client-side
- Server never accesses plaintext data

### ✍️ Digital Signatures
- RSA-2048 digital signatures
- Ciphertext-bound signatures ensure integrity
- Any modification invalidates verification

### 🧨 Tampering Detection
- Simulated ciphertext modification
- Signature verification fails immediately
- Demonstrates integrity protection against MITM attacks

### 🔁 Replay-Attack Protection
- Cryptographic nonce per message
- Timestamp freshness validation
- Replayed or expired messages are rejected

### 🚨 SOC-Style Alert Logging
- Security events logged with severity levels:
  - **HIGH** → Integrity violation
  - **MEDIUM** → Replay attack
  - **LOW** → Expired message
- Alerts displayed in UI and browser console
- No sensitive data logged

### 🎨 Professional Security UI
- Read-only encrypted output
- Visual SOC alerts panel
- Modern, security-product-style interface

---

## 🧠 Security Guarantees

| Property | Status |
|--------|--------|
| Confidentiality | ✅ AES-256-GCM |
| Integrity | ✅ RSA Digital Signatures |
| Authenticity | ✅ Signature Verification |
| Replay Protection | ✅ Nonce + Timestamp |
| Attack Detection | ✅ SOC Alerts |
| Server Blindness | ✅ No plaintext |

---

## 🛠 Tech Stack

- **Frontend:** HTML, CSS, JavaScript (Web Crypto API)
- **Backend:** Node.js, Express
- **Cryptography:** AES-256-GCM, RSA-2048
- **Security Concepts:** E2EE, Digital Signatures, Replay Protection, SOC Monitoring

---


