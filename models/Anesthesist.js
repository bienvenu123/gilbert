const mongoose = require("mongoose");

const { Schema } = mongoose;

const AnesthesistSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    employeeID: { type: String, required: true, trim: true, unique: true, index: true },
    specialty: { type: String, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Anesthesist", AnesthesistSchema);


