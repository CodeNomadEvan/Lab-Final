const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  medicine: { type: mongoose.Schema.Types.ObjectId, ref: "Medicine", required: true },
  batch_no: { type: String, required: true, trim: true },
  quantity: { type: Number, required: true, min: 1 },
  expiry_date: { type: Date, required: true }
}, { timestamps: true });
schema.index({ medicine: 1, batch_no: 1 }, { unique: true });
module.exports = mongoose.model("Batch", schema);
