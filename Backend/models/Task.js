const { sequelize, Sequelize } = require('../config/db');

const Task = sequelize.define('Task', {
  id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: Sequelize.STRING, allowNull: false },
  description: { type: Sequelize.TEXT },
  status: { type: Sequelize.ENUM('Pending', 'In Progress', 'Completed'), defaultValue: 'Pending' },
  assignedTo: { type: Sequelize.INTEGER },
  createdBy: { type: Sequelize.INTEGER },
}, { timestamps: true });

module.exports = Task;
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  status: { type: String, enum: ['Pending', 'In Progress', 'Completed'], default: 'Pending' },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);
