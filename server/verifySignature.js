const crypto = require("crypto");
const fs = require("fs");

const data = JSON.parse(fs.readFileSync("./storage/messages.json"));
const last = data[data.length - 1];

const publicKey = fs.readFileSync("./keys/sender_public.pem", "utf8");

const_srclast;const verifier = crypto.createVerify("SHA256");
verifier.update("Hello Alice, this is a top secret message");
verifier.end();

const isValid = verifier.verify(publicKey, last.signature, "base64");

console.log("Signature valid:", isValid);
