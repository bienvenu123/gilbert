const mongoose = require("mongoose");

const { Schema } = mongoose;

const PatientSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    address: { type: String, trim: true },
    age: { type: Number, min: 0 },
    gender: {
      type: String,
      enum: ["male", "female", "other", "unknown"],
      default: "unknown",
    },
    MRN: { type: String, trim: true, unique: true, index: true },
    ASAClass: { type: String, trim: true },
    dateOfOperation: { type: Date },
    typeOfAnaesthesia: { type: String, trim: true },
    diagnosis: { type: String, trim: true },
    procedures: [{ type: String, trim: true }],
    surgicalSpeciality: { type: String, trim: true },
    timeFrom: { type: String, trim: true }, // e.g. "08:30"
    timeTo: { type: String, trim: true }, // e.g. "10:15"
    surgeryType: { type: String, trim: true },
    surgeryCategory: { type: String, trim: true },
    remarks: { type: String, trim: true },

    surgeon_id: { type: Schema.Types.ObjectId, ref: "Surgeon" },
    anesthesist_id: { type: Schema.Types.ObjectId, ref: "Anesthesist" },
    insurance_id: { type: Schema.Types.ObjectId, ref: "Insurance" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", PatientSchema);


