const express = require("express");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();
app.use(express.json());

// Test database connection
app.get("/test-db", async (req, res) => {
  try {
    const pool = new Pool({
      host: process.env.POSTGRES_HOST || "localhost",
      port: process.env.POSTGRES_PORT || 5432,
      database: process.env.POSTGRES_DB || "ciphersqlstudio",
      user: process.env.POSTGRES_USER || "postgres",
      password: process.env.POSTGRES_PASSWORD || "password",
    });

    const client = await pool.connect();
    const result = await client.query("SELECT NOW()");
    client.release();

    res.json({
      status: "Database connected successfully",
      timestamp: result.rows[0].now,
    });
  } catch (error) {
    res.status(500).json({
      status: "Database connection failed",
      error: error.message,
    });
  }
});

// Test basic query execution
app.post("/test-query", async (req, res) => {
  try {
    const { query } = req.body;

    const pool = new Pool({
      host: process.env.POSTGRES_HOST || "localhost",
      port: process.env.POSTGRES_PORT || 5432,
      database: process.env.POSTGRES_DB || "ciphersqlstudio",
      user: process.env.POSTGRES_USER || "postgres",
      password: process.env.POSTGRES_PASSWORD || "password",
    });

    const client = await pool.connect();
    const result = await client.query(query);
    client.release();

    res.json({
      success: true,
      rowCount: result.rowCount,
      rows: result.rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

const PORT = 5001; // Different port for testing
app.listen(PORT, () => {
  console.log(`Test server running on port ${PORT}`);
});
