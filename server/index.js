const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors()); // Allows frontend to talk to backend
app.use(express.json()); // Allows reading JSON from frontend

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false } // Required for Supabase
});

// Route 1: Sign up / Calculate & Save BMI
app.post('/api/bmi', async (req, res) => {
  const { username, password, heightCm, weightKg } = req.body;
  const heightM = heightCm / 100;
  const bmi = (weightKg / (heightM * heightM)).toFixed(1);

  try {
    const result = await pool.query(
      'INSERT INTO users (username, password, bmi) VALUES ($1, $2, $3) RETURNING bmi',
      [username, password, bmi]
    );
    res.json({ bmi: result.rows[0].bmi });
  } catch (err) {
    res.status(400).json({ error: 'Username already exists or database error.' });
  }
});

// Route 2: Sign in & Retrieve BMI
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const result = await pool.query(
      'SELECT bmi FROM users WHERE username = $1 AND password = $2',
      [username, password]
    );
    if (result.rows.length > 0) {
      res.json({ bmi: result.rows[0].bmi });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
