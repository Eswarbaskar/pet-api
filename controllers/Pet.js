
const Pet = require("../models/Pet");

exports.addPet = async (req, res) => {
  try {
    const { name, breed, age, distinguishingFeatures, latitude, longitude } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({ error: "Latitude and longitude are required" });
    }

    const pet = await Pet.create({
      name,
      type: breed,
      age,
      distinguishingFeatures,
      owner: req.user.id,
      location: {
        type: "Point",
        coordinates: [parseFloat(longitude), parseFloat(latitude)],
      },
      photo: req.file ? req.file.filename : null,
    });

    res.status(201).json(pet);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};



exports.getMyPets = async (req, res) => {
  try {
    const pets = await Pet.find()
      .populate("owner", "username email");

    res.json(pets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

