const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mysqlpool = require('../db');

// register function to handle user registration
// This function checks if the user already exists, hashes the password, and saves the user to the database.  
const register = async (req, res) => {
    const { name , email, password } = req.body; 
    try {
        // Check if user already exists
        const existingUser = await mysqlpool.query('SELECT * FROM users WHERE email = ?', [email]);
        if (existingUser[0].length > 0) {
            return res.status(400).json({ message: 'User already exists' });
        }
        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);
        // Insert new user into the database
        const result = await mysqlpool.query('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, hashedPassword]);
        res.status(201).json({ message: 'User registered successfully', userId: result[0].insertId });
    } catch (error) {
        console.error('Error during registration:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

// Controller function for login
const login = async (req, res) => {
    // Step 1: Extract data from request body
    const { email, password } = req.body;
    try {
    // Step 2: Check if user exists in the database
    const [users] = await mysqlpool.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    if (users.length === 0) {
      // No user found with this email
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const user = users[0];
    // Step 3: Compare given password with hashed password in DB
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    // Step 4: Create JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email }, // payload
      process.env.JWT_SECRET,            // secret key
      { expiresIn: '1h' }                // token expiry
    );
    // Step 5: Respond with the token
    res.status(200).json({ token });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
    

module.exports = {
  register,
  login
};