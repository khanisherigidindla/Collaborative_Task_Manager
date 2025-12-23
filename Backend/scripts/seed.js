require('dotenv').config();
const { connectDB } = require('../config/db');
const User = require('../models/User');
const Task = require('../models/Task');

async function seed() {
  await connectDB();

  try {
    const [manager, created] = await User.findOrCreate({
      where: { email: 'manager@example.com' },
      defaults: { name: 'Manager', email: 'manager@example.com', password: 'password123', role: 'Manager' }
    });
    console.log(created ? 'Manager user created.' : 'Manager user already exists.');

    const task1 = await Task.findOrCreate({
      where: { title: 'Seed Task 1' },
      defaults: { description: 'This is a seeded task', status: 'Pending', createdBy: manager.id }
    });
    const task2 = await Task.findOrCreate({
      where: { title: 'Seed Task 2' },
      defaults: { description: 'Another seeded task', status: 'Pending', createdBy: manager.id }
    });

    console.log('Seed tasks ensured.');
  } catch (err) {
    console.error('Seeding failed:', err.message || err);
  } finally {
    process.exit(0);
  }
}

seed();
