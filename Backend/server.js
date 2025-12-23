const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();
const { connectDB } = require('./config/db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
app.use(limiter);

// Connect DB (non-fatal) and ensure manager user exists
connectDB().then(async () => {
	try {
		const User = require('./models/User');
		const email = process.env.MANAGER_EMAIL || 'khanishram@gmail.com';
		const password = process.env.MANAGER_PASSWORD || 'Khanish@123';
		const name = process.env.MANAGER_NAME || 'Manager';
		const [user, created] = await User.findOrCreate({ where: { email }, defaults: { name, email, password, role: 'Manager' } });
		if (created) {
			console.log('Default manager created:', email);
		} else {
			console.log('Manager exists:', email);
		}
	} catch (err) {
		console.log('Manager creation skipped:', err.message);
	}
}).catch((e) => console.log('DB connect failed:', e && e.message));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/tasks', require('./routes/tasks'));

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
