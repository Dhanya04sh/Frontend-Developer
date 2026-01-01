const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const auth = require("../middleware/authMiddleware");

// GET all tasks
router.get("/", auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Failed to load tasks" });
  }
});

// CREATE task
router.post("/", auth, async (req, res) => {
  try {
    const task = new Task({
      title: req.body.title,
      description: req.body.description,
      user: req.user.id,
    });

    await task.save();
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: "Failed to add task" });
  }
});

// UPDATE task (complete)
router.put("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) return res.status(404).json({ message: "Task not found" });

    task.completed = req.body.completed;
    await task.save();

    res.json(task);
  } catch {
    res.status(400).json({ message: "Failed to update task" });
  }
});

// DELETE task
router.delete("/:id", auth, async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
  } catch {
    res.status(400).json({ message: "Failed to delete task" });
  }
});

module.exports = router;
