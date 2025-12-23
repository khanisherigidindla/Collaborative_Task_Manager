const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const ActivityLog = require('../models/ActivityLog');
const { authenticate, authorize } = require('../middleware/auth');

// GET tasks - managers get all, users get assigned tasks
router.get('/', authenticate, async (req, res) => {
  try {
    if (req.user && req.user.role === 'Manager') {
      const tasks = await Task.findAll({ limit: 100 });
      return res.json(tasks);
    }
    // regular user
    const tasks = await Task.findAll({ where: { assignedTo: req.user.id } });
    return res.json(tasks);
  } catch (err) {
    return res.status(500).json([]);
  }
});

// Create task (Manager only)
router.post('/', authenticate, authorize(['Manager']), async (req, res) => {
  try {
    const data = req.body;
    data.createdBy = req.user.id;
    const task = await Task.create(data);
    await ActivityLog.create({ taskId: task.id, action: 'created', performedBy: req.user.id });
    return res.status(201).json(task);
  } catch (err) {
    return res.status(400).json({ error: 'Could not create' });
  }
});

// Update task (Manager only)
router.put('/:id', authenticate, authorize(['Manager']), async (req, res) => {
  try {
    await Task.update(req.body, { where: { id: req.params.id } });
    const task = await Task.findByPk(req.params.id);
    await ActivityLog.create({ taskId: task.id, action: 'updated', performedBy: req.user.id });
    return res.json(task);
  } catch (err) {
    return res.status(400).json({ error: 'Could not update' });
  }
});

// Delete task (Manager only)
router.delete('/:id', authenticate, authorize(['Manager']), async (req, res) => {
  try {
    await Task.destroy({ where: { id: req.params.id } });
    await ActivityLog.create({ taskId: req.params.id, action: 'deleted', performedBy: req.user.id });
    return res.json({ message: 'Deleted' });
  } catch (err) {
    return res.status(400).json({ error: 'Could not delete' });
  }
});

module.exports = router;
