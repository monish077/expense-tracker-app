const router = require("express").Router();
const mongoose = require('mongoose');
const Expense = require("../models/Expense");
const auth = require("../middleware/authMiddleware");

// ➕ CREATE
router.post("/", auth, async (req, res) => {
  try {
    console.log("📝 Creating expense for user:", req.user.id);
    console.log("Request body:", req.body);
    
    const expense = await Expense.create({
      ...req.body,
      userId: req.user.id,
    });
    
    console.log("✅ Expense created:", expense._id);
    res.status(201).json(expense);
  } catch (err) {
    console.error("🔥 CREATE ERROR:", err.message);
    res.status(500).json({ msg: "Create failed", error: err.message });
  }
});

// 📥 GET
router.get("/", auth, async (req, res) => {
  try {
    console.log("📥 Fetching expenses for user:", req.user.id);
    
    const expenses = await Expense.find({ userId: req.user.id })
      .sort({ createdAt: -1 });
    
    console.log(`✅ Found ${expenses.length} expenses`);
    res.json(expenses);
  } catch (err) {
    console.error("🔥 FETCH ERROR:", err.message);
    res.status(500).json({ msg: "Fetch failed", error: err.message });
  }
});

// ✏️ UPDATE
router.put("/:id", auth, async (req, res) => {
  try {
    console.log("✏️ Updating expense:", req.params.id);
    console.log("Update data:", req.body);
    
    // Validate ID format
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ msg: "Invalid expense ID format" });
    }
    
    const updated = await Expense.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!updated) {
      console.log("❌ Expense not found or unauthorized");
      return res.status(404).json({ msg: "Expense not found or unauthorized" });
    }

    console.log("✅ Expense updated:", updated._id);
    res.json(updated);
  } catch (err) {
    console.error("🔥 UPDATE ERROR:", err.message);
    res.status(500).json({ msg: "Update failed", error: err.message });
  }
});

// 🗑 DELETE - Make sure this is correct
router.delete("/:id", auth, async (req, res) => {
  try {
    console.log("DELETE request received for ID:", req.params.id);
    
    const result = await Expense.deleteOne({
      _id: req.params.id,
      userId: req.user.id
    });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ msg: "Expense not found" });
    }
    
    res.json({ msg: "Expense deleted successfully" });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ msg: "Delete failed" });
  }
});

module.exports = router;