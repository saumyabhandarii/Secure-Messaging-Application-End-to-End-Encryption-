const express = require("express");
const cors = require("cors");

const messageRoutes = require("./routes/message.routes");
const keyRoutes = require("./routes/key.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/messages", messageRoutes);
app.use("/api/keys", keyRoutes);

app.get("/", (req, res) => {
  res.send("Secure Messaging Server Running");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
