const mongoose = require('mongoose');

const EquipamentoSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descricao: { type: String, required: true },
  local: { type: String, required: true },
  laboratorio: { type: String, required: true },
  dataHora: { type: Date, required: true },
  fotoUrl: { type: String }, // URL to uploaded file (optional)
  fotoBase64: { type: String }, // base64 image (optional)
}, { timestamps: true });

module.exports = mongoose.model('Equipamento', EquipamentoSchema);
