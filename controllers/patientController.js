const mongoose = require("mongoose");
const Patient = require("../models/Patient");

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

exports.createPatient = async (req, res, next) => {
  try {
    const patient = await Patient.create(req.body);
    return res.status(201).json(patient);
  } catch (err) {
    return next(err);
  }
};

exports.getPatients = async (req, res, next) => {
  try {
    const { page = "1", limit = "20", q, mrn } = req.query;
    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit, 10) || 20, 1), 200);
    const skip = (pageNum - 1) * limitNum;

    const filter = {};
    if (mrn) filter.MRN = String(mrn).trim();
    if (q) {
      const query = String(q).trim();
      filter.$or = [
        { name: { $regex: query, $options: "i" } },
        { MRN: { $regex: query, $options: "i" } },
      ];
    }

    const [items, total] = await Promise.all([
      Patient.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Patient.countDocuments(filter),
    ]);

    return res.json({
      items,
      page: pageNum,
      limit: limitNum,
      total,
      pages: Math.ceil(total / limitNum) || 0,
    });
  } catch (err) {
    return next(err);
  }
};

exports.getPatientById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) return res.status(400).json({ message: "Invalid id" });

    const patient = await Patient.findById(id);
    if (!patient) return res.status(404).json({ message: "Patient not found" });

    return res.json(patient);
  } catch (err) {
    return next(err);
  }
};

exports.updatePatient = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) return res.status(400).json({ message: "Invalid id" });

    const updated = await Patient.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Patient not found" });

    return res.json(updated);
  } catch (err) {
    return next(err);
  }
};

exports.deletePatient = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) return res.status(400).json({ message: "Invalid id" });

    const deleted = await Patient.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Patient not found" });

    return res.json({ message: "Patient deleted" });
  } catch (err) {
    return next(err);
  }
};


