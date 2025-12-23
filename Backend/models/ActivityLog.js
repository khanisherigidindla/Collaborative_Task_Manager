const { sequelize, Sequelize } = require('../config/db');

const ActivityLog = sequelize.define('ActivityLog', {
  id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
  taskId: { type: Sequelize.INTEGER },
  action: { type: Sequelize.STRING },
  performedBy: { type: Sequelize.INTEGER },
}, { timestamps: true });

module.exports = ActivityLog;
