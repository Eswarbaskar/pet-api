const express = require("express");
const { protect } = require("../middleware/auth");
const reportController = require("../controllers/Report");
const { upload } = require("../utils/upload");

const router = express.Router();

router.post("/", protect,upload.single("photo"), reportController.addReport);
router.get("/", protect, reportController.getMyReports);

module.exports = router;