const Medicine = require("../models/Medicine");
const Batch = require("../models/Batch");

async function stockFor(medicineId) {
  const now = new Date();
  const result = await Batch.aggregate([
    { $match: { medicine: medicineId, expiry_date: { $gt: now } } },
    { $group: { _id: null, available_stock: { $sum: "$quantity" } } }
  ]);
  return result[0] ? result[0].available_stock : 0;
}
function stockStatus(stock, reorder) {
  if (stock === 0) return "Out of Stock";
  if (stock <= reorder) return "Low Stock";
  return "In Stock";
}
exports.listMedicines = async (req, res, next) => {
  try {
    const search = String(req.query.search || "");
    const medicines = await Medicine.find({ name: { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } }).sort({ name: 1 });
    const data = await Promise.all(medicines.map(async (m) => {
      const available_stock = await stockFor(m._id);
      return { ...m.toObject(), available_stock, stock_status: stockStatus(available_stock, m.reorder_level) };
    }));
    res.json({ success: true, count: data.length, data });
  } catch (error) { next(error); }
};
exports.createMedicine = async (req, res, next) => {
  try {
    const { name, unit_price, reorder_level } = req.body;
    if (!name || !(Number(unit_price) > 0) || !(Number(reorder_level) >= 0)) return res.status(400).json({ success: false, message: "Name, price > 0 and reorder level >= 0 are required" });
    const medicine = await Medicine.create({ name, unit_price, reorder_level });
    res.status(201).json({ success: true, message: "Medicine created", data: medicine });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ success: false, message: "Medicine name must be unique" });
    next(error);
  }
};
exports.updateMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!medicine) return res.status(404).json({ success: false, message: "Medicine not found" });
    res.json({ success: true, data: medicine });
  } catch (error) { next(error); }
};
exports.deleteMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findByIdAndDelete(req.params.id);
    if (!medicine) return res.status(404).json({ success: false, message: "Medicine not found" });
    res.json({ success: true, message: "Medicine deleted" });
  } catch (error) { next(error); }
};
exports.addBatch = async (req, res, next) => {
  try {
    const { batch_no, quantity, expiry_date } = req.body;
    if (!batch_no || !(Number(quantity) > 0) || !expiry_date || new Date(expiry_date) <= new Date()) {
      return res.status(400).json({ success: false, message: "Batch number, quantity > 0 and future expiry date are required" });
    }
    const medicine = await Medicine.findById(req.params.id);
    if (!medicine) return res.status(404).json({ success: false, message: "Medicine not found" });
    const batch = await Batch.create({ medicine: medicine._id, batch_no, quantity, expiry_date });
    res.status(201).json({ success: true, message: "Batch added", data: batch });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ success: false, message: "Batch number already exists for this medicine" });
    next(error);
  }
};
exports.listBatches = async (req, res, next) => {
  try {
    const batches = await Batch.find({ medicine: req.params.id }).sort({ expiry_date: 1 });
    res.json({ success: true, count: batches.length, data: batches });
  } catch (error) { next(error); }
};
