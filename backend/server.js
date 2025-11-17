const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRouter = require("./auth");

const app = express();
app.use(cors());
app.use(express.json());

// ROUTER
app.use("/auth", authRouter);

app.get("/", (req, res) => {
  res.json({ message: "VR Akademi LMS Backend Çalışıyor 🚀" });
});

app.get("/api/test", (req, res) => {
  res.json({ message: "Backend bağlantısı başarılı!" });
});
// MongoDB Bağlantısı
mongoose.connect("mongodb+srv://vradmin:Ea106573@cluster0.xerlm3.mongodb.net/vr-akademi?retryWrites=true&w=majority&appName=Cluster0")
    .then(() => console.log("MongoDB bağlandı"))
    .catch(err => console.error("MongoDB bağlantı hatası:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend çalışıyor: http://localhost:${PORT}`);
});
