const express = require("express");
const {
  createAnesthesist,
  getAnesthesists,
  getAnesthesistById,
  updateAnesthesist,
  deleteAnesthesist,
} = require("../controllers/anesthesistController");

const router = express.Router();

router.post("/", createAnesthesist);
router.get("/", getAnesthesists);
router.get("/:id", getAnesthesistById);
router.put("/:id", updateAnesthesist);
router.patch("/:id", updateAnesthesist);
router.delete("/:id", deleteAnesthesist);

module.exports = router;


