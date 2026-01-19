const mongoose = require("mongoose");

const { Schema } = mongoose;

const InsuranceSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    policyNumber: { type: String, required: true, trim: true, unique: true, index: true },
    coverageDetails: { type: String, trim: true },
    contact: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Insurance", InsuranceSchema);


