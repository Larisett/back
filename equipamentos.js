const express = require('express');
const router = express.Router();
const Equipamento = require('../models/Equipamento');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// multer setup to store uploads in /uploads
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + Math.round(Math.random()*1E9);
    cb(null, unique + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Create equipamento (accepts JSON with fotoBase64 OR multipart/form-data with 'foto' file)
router.post('/', upload.single('foto'), async (req, res) => {
  try {
    const { titulo, descricao, local, laboratorio, dataHora, fotoBase64 } = req.body;

    let fotoUrl = null;
    let fotoBase64Stored = null;

    if (req.file) {
      fotoUrl = `/uploads/${req.file.filename}`;
    } else if (fotoBase64) {
      // optionally save base64 as file and serve it
      const matches = fotoBase64.match(/^data:([A-Za-z-+/]+);base64,(.+)$/);
      const data = matches ? matches[2] : fotoBase64;
      const buffer = Buffer.from(data, 'base64');
      const filename = Date.now() + '-' + Math.round(Math.random()*1E9) + '.jpg';
      const filepath = path.join(uploadDir, filename);
      fs.writeFileSync(filepath, buffer);
      fotoUrl = `/uploads/${filename}`;
      fotoBase64Stored = fotoBase64;
    }

    const equipamento = new Equipamento({
      titulo,
      descricao,
      local,
      laboratorio,
      dataHora: dataHora ? new Date(dataHora) : new Date(),
      fotoUrl,
      fotoBase64: fotoBase64Stored,
    });

    await equipamento.save();
    res.status(201).json(equipamento);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
});

// List equipamentos
router.get('/', async (req, res) => {
  try {
    const list = await Equipamento.find().sort({ createdAt: -1 }).limit(200);
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
