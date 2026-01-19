const mongoose = require("mongoose");
const Insurance = require("../models/Insurance");

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

exports.createInsurance = async (req, res, next) => {
  try {
    const created = await Insurance.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
};

exports.getInsurances = async (req, res, next) => {
  try {
    const { page = "1", limit = "20", q, policyNumber } = req.query;
    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit, 10) || 20, 1), 200);
    const skip = (pageNum - 1) * limitNum;

    const filter = {};
    if (policyNumber) filter.policyNumber = String(policyNumber).trim();
    if (q) {
      const query = String(q).trim();
      filter.$or = [
        { name: { $regex: query, $options: "i" } },
        { policyNumber: { $regex: query, $options: "i" } },
        { contact: { $regex: query, $options: "i" } },
      ];
    }

    const [items, total] = await Promise.all([
      Insurance.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Insurance.countDocuments(filter),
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

exports.getInsuranceById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) return res.status(400).json({ message: "Invalid id" });

    const item = await Insurance.findById(id);
    if (!item) return res.status(404).json({ message: "Insurance not found" });

    return res.json(item);
  } catch (err) {
    return next(err);
  }
};

exports.updateInsurance = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) return res.status(400).json({ message: "Invalid id" });

    const updated = await Insurance.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Insurance not found" });

    return res.json(updated);
  } catch (err) {
    return next(err);
  }
};

exports.deleteInsurance = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) return res.status(400).json({ message: "Invalid id" });

    const deleted = await Insurance.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Insurance not found" });

    return res.json({ message: "Insurance deleted" });
  } catch (err) {
    return next(err);
  }
};


