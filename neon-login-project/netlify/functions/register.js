const { Pool } = require('pg');
const bcrypt = require('bcrypt');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

exports.handler = async (event) => {
  const { username, email, password } = JSON.parse(event.body);

  const hashed = await bcrypt.hash(password, 10);

  try {
    await pool.query(
      "INSERT INTO users (username, email, password) VALUES ($1,$2,$3)",
      [username, email, hashed]
    );

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Registered successfully" })
    };
  } catch (err) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "User already exists" })
    };
  }
};