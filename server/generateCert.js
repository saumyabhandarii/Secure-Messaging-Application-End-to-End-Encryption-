const selfsigned = require("selfsigned");
const fs = require("fs");
const path = require("path");

const attrs = [{ name: "commonName", value: "localhost" }];
const pems = selfsigned.generate(attrs);

const certDir = path.join(__dirname, "../certs");

if (!fs.existsSync(certDir)) {
  fs.mkdirSync(certDir, { recursive: true });
}

fs.writeFileSync(path.join(certDir, "key.pem"), pems.private);
fs.writeFileSync(path.join(certDir, "cert.pem"), pems.cert);

console.log("Certificates generated");
