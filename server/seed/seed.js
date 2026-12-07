require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Medicine = require("../models/Medicine");
const Batch = require("../models/Batch");

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await User.deleteMany({});
  await Medicine.deleteMany({});
  await Batch.deleteMany({});
  const admin = await User.create({ name: "System Admin", email: "admin@pharmacy.local", password: await bcrypt.hash("Admin123!", 10), role: "admin", status: "Approved" });
  const pharmacist = await User.create({ name: "Demo Pharmacist", email: "pharmacist@pharmacy.local", password: await bcrypt.hash("Pharma123!", 10), role: "pharmacist", status: "Approved" });
  await User.create({ name: "Pending Pharmacist", email: "pending@pharmacy.local", password: await bcrypt.hash("Pending123!", 10), role: "pharmacist", status: "Pending" });
  const med = await Medicine.create({ name: "Paracetamol 500mg", unit_price: 2.5, reorder_level: 20 });
  await Batch.create({ medicine: med._id, batch_no: "PCM-2026-01", quantity: 100, expiry_date: new Date(Date.now() + 240 * 86400000) });
  await Batch.create({ medicine: med._id, batch_no: "PCM-2026-02", quantity: 50, expiry_date: new Date(Date.now() + 420 * 86400000) });
  console.log("Seed complete", { admin: admin.email, pharmacist: pharmacist.email });
  await mongoose.disconnect();
}
seed().catch((e) => { console.error(e); process.exit(1); });
