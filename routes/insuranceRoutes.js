const express = require("express");
const {
  createInsurance,
  getInsurances,
  getInsuranceById,
  updateInsurance,
  deleteInsurance,
} = require("../controllers/insuranceController");

const router = express.Router();

router.post("/", createInsurance);
router.get("/", getInsurances);
router.get("/:id", getInsuranceById);
router.put("/:id", updateInsurance);
router.patch("/:id", updateInsurance);
router.delete("/:id", deleteInsurance);

module.exports = router;


