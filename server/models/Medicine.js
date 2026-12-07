const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  unit_price: { type: Number, required: true, min: 0.01 },
  reorder_level: { type: Number, required: true, min: 0, default: 0 }
}, { timestamps: true });
module.exports = mongoose.model("Medicine", schema);
