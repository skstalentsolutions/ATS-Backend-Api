const express = require("express");
const router = express.Router();
const Role = require("../models/Role");

// GET all roles
router.get("/", async (req, res) => {
  try {
    const roles = await Role.find().sort({ createdAt: 1 });
    res.json(roles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE new role
router.post("/", async (req, res) => {
  try {
    const { name, description, status, permissions } = req.body;
    if (!name || !description) {
      return res.status(400).json({ message: "Role name and description are required" });
    }
    const existing = await Role.findOne({ name: name.trim() });
    if (existing) {
      return res.status(400).json({ message: "Role already exists" });
    }
    const role = await Role.create({
      name: name.trim(),
      description: description.trim(),
      status: status || "Active",
      permissions: Array.isArray(permissions) ? permissions : [],
    });
    res.status(201).json(role);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE role or permissions
router.put("/:id", async (req, res) => {
  try {
    const updated = await Role.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated) return res.status(404).json({ message: "Role not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE role
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Role.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Role not found" });
    res.json({ message: "Role deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
