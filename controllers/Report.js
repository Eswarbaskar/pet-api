const Report = require("../models/Report");

exports.addReport = async (req, res) => {
  try {
    const { type, description, petId, lat, lng } = req.body;

    if (!type || !description || !petId) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const report = await Report.create({
      type,
      description,
      pet: petId,
      lat,
      lng,
      photo: req.file ? `/uploads/${req.file.filename}` : null,
      createdBy: req.user.id,
    });

    res.status(201).json(report);
  } catch (err) {
    console.error("Error in addReport:", err);
    res.status(500).json({ error: err.message });
  }
};


exports.getMyReports = async (req, res) => {
  try {
    const reports = await Report.find().populate("pet");
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
