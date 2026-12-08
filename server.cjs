const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const bcrypt = require('bcryptjs');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: "posgre",
    host: "localhost",
    database: "T-T",
    password: "mixky21365",
    port: 5432,
});

app.post('/register', async (req, res) => {
    const { email, username, password_hash, confirmPassword } = req.body;
    if (!email || !username || !password_hash || !confirmPassword) {
        return res.status(400).json({ message: 'All fields are required.' });
    }

    if (password_hash !== confirmPassword) {
        return res.status(400).json({ message: 'Passwords do not match.' });
    }
    try {
        const hashedPassword = await bcrypt.hash(password_hash, 10);

        const insertQuery = 
            `INSERT INTO users (email, username, password_hash)
            VALUES ($1, $2, $3) RETURNING id`
        ;
        const values = [
            email,
            username,
            hashedPassword,
        ];

        const result = await pool.query(insertQuery, values);

        console.log('User registered:', result.rows[0]);

        res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
})

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});