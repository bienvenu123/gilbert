const express = require("express");
const {
  createSurgeon,
  getSurgeons,
  getSurgeonById,
  updateSurgeon,
  deleteSurgeon,
} = require("../controllers/surgeonController");

const router = express.Router();

router.post("/", createSurgeon);
router.get("/", getSurgeons);
router.get("/:id", getSurgeonById);
router.put("/:id", updateSurgeon);
router.patch("/:id", updateSurgeon);
router.delete("/:id", deleteSurgeon);

module.exports = router;


