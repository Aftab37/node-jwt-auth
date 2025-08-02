// nodeJs_authenticator\auth-backend\routes\auth.js
const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authcontroller');

// Registration route
// POST /api/auth/register
router.post('/register', register);

// Login route
// POST /api/auth/login
router.post('/login', login);

module.exports = router;
