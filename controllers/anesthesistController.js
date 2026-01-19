const mongoose = require("mongoose");
const Anesthesist = require("../models/Anesthesist");

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

exports.createAnesthesist = async (req, res, next) => {
  try {
    const created = await Anesthesist.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
};

exports.getAnesthesists = async (req, res, next) => {
  try {
    const { page = "1", limit = "20", q, employeeID } = req.query;
    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit, 10) || 20, 1), 200);
    const skip = (pageNum - 1) * limitNum;

    const filter = {};
    if (employeeID) filter.employeeID = String(employeeID).trim();
    if (q) {
      const query = String(q).trim();
      filter.$or = [
        { name: { $regex: query, $options: "i" } },
        { employeeID: { $regex: query, $options: "i" } },
        { email: { $regex: query, $options: "i" } },
      ];
    }

    const [items, total] = await Promise.all([
      Anesthesist.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Anesthesist.countDocuments(filter),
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

exports.getAnesthesistById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) return res.status(400).json({ message: "Invalid id" });

    const item = await Anesthesist.findById(id);
    if (!item) return res.status(404).json({ message: "Anesthesist not found" });

    return res.json(item);
  } catch (err) {
    return next(err);
  }
};

exports.updateAnesthesist = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) return res.status(400).json({ message: "Invalid id" });

    const updated = await Anesthesist.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Anesthesist not found" });

    return res.json(updated);
  } catch (err) {
    return next(err);
  }
};

exports.deleteAnesthesist = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) return res.status(400).json({ message: "Invalid id" });

    const deleted = await Anesthesist.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Anesthesist not found" });

    return res.json({ message: "Anesthesist deleted" });
  } catch (err) {
    return next(err);
  }
};


