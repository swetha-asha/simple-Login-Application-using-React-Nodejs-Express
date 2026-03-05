const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security: Rate limiting
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // Limit each IP to 10 login requests per windowMs
    message: { message: 'Too many login attempts, please try again after 15 minutes' }
});

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.post('/login', loginLimiter, (req, res) => {
    const { username, password } = req.body;

    const adminUsername = process.env.ADMIN_USERNAME || 'admin';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin';

    // Simple validation for the test
    if (username === adminUsername && password === adminPassword) {
        return res.status(200).json({
            message: 'Login successful',
            user: { username: adminUsername, role: 'administrator' }
        });
    }

    return res.status(401).json({ message: 'Invalid username or password' });
});

app.listen(PORT, () => {
    console.log(`🚀 Premium Backend running on http://localhost:${PORT}`);
});
