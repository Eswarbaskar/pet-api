
const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  type: { type: String, required: true },
  description: { type: String, required: true },
  pet: { type: mongoose.Schema.Types.ObjectId, ref: "Pet", required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
}, { timestamps: true });

module.exports = mongoose.model("Report", reportSchema);
