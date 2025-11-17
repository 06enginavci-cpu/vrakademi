const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();

// Geçici kullanıcı verisi (ileride MongoDB'ye geçeceğiz)
let users = [];

const SECRET = "vr-akademi-super-secret";

// Kayıt
// Kayıt
router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  // Boş alan kontrolü
  if (!email || !password) {
    return res.status(400).json({ message: "Email ve şifre gerekli" });
  }

  // Email zaten var mı kontrolü
  const existing = users.find((u) => u.email === email);
  if (existing) {
    return res.status(400).json({ message: "Bu email zaten kayıtlı" });
  }

  // Şifreyi hashle
  const hashed = await bcrypt.hash(password, 10);

  const newUser = { email, password: hashed };
  users.push(newUser);

  return res.json({ message: "Kayıt başarılı" });
});

// Giriş
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email);
  if (!user) {
    return res.status(400).json({ message: "Kullanıcı bulunamadı" });
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(400).json({ message: "Şifre hatalı" });
  }

  const token = jwt.sign({ email: user.email }, SECRET, { expiresIn: "1d" });

  return res.json({ message: "Giriş başarılı", token });
});

module.exports = router;
