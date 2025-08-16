const express = require("express");
const { protect } = require("../middleware/auth");
const petController = require("../controllers/Pet");
const { upload } = require("../utils/upload");

const router = express.Router();

router.get("/", protect, petController.getMyPets);
router.post("/", protect, upload.single("photo"), petController.addPet);


module.exports = router;