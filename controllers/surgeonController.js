const mongoose = require("mongoose");
const Surgeon = require("../models/Surgeon");

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

exports.createSurgeon = async (req, res, next) => {
  try {
    const created = await Surgeon.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
};

exports.getSurgeons = async (req, res, next) => {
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
      Surgeon.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Surgeon.countDocuments(filter),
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

exports.getSurgeonById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) return res.status(400).json({ message: "Invalid id" });

    const item = await Surgeon.findById(id);
    if (!item) return res.status(404).json({ message: "Surgeon not found" });

    return res.json(item);
  } catch (err) {
    return next(err);
  }
};

exports.updateSurgeon = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) return res.status(400).json({ message: "Invalid id" });

    const updated = await Surgeon.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Surgeon not found" });

    return res.json(updated);
  } catch (err) {
    return next(err);
  }
};

exports.deleteSurgeon = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) return res.status(400).json({ message: "Invalid id" });

    const deleted = await Surgeon.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Surgeon not found" });

    return res.json({ message: "Surgeon deleted" });
  } catch (err) {
    return next(err);
  }
};


