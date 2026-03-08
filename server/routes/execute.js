const express = require("express");
const router = express.Router();
const { Pool } = require("pg");

// PostgreSQL connection pool
const pool = new Pool({
  host: process.env.POSTGRES_HOST || "localhost",
  port: process.env.POSTGRES_PORT || 5432,
  database: process.env.POSTGRES_DB || "ciphersqlstudio",
  user: process.env.POSTGRES_USER || "postgres",
  password: process.env.POSTGRES_PASSWORD || "password",
  max: 20, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Test database connection on startup
pool.on("connect", () => {
  console.log("Connected to PostgreSQL database");
});

pool.on("error", (err) => {
  console.error("Unexpected error on idle client", err);
  process.exit(-1);
});

// POST /api/execute - Execute SQL query
router.post("/", async (req, res) => {
  try {
    const { query, assignmentId } = req.body;

    if (!query || typeof query !== "string") {
      return res
        .status(400)
        .json({ error: "Query is required and must be a string" });
    }

    // Basic query validation and sanitization
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      return res.status(400).json({ error: "Query cannot be empty" });
    }

    // Prevent dangerous operations
    const dangerousPatterns = [
      /\b(drop|delete|update|insert|alter|create|truncate)\b/i,
      /\b(exec|execute)\b/i,
      /;/g, // Multiple statements
    ];

    for (const pattern of dangerousPatterns) {
      if (pattern.test(trimmedQuery)) {
        return res.status(400).json({
          error:
            "Query contains potentially dangerous operations. Only SELECT queries are allowed.",
        });
      }
    }

    // Execute the query
    const client = await pool.connect();
    try {
      // Set a timeout for the query (30 seconds)
      await client.query("SET statement_timeout = 30000");

      const result = await client.query(trimmedQuery);

      // Format the response
      const response = {
        success: true,
        rowCount: result.rowCount,
        command: result.command,
      };

      if (result.rows && result.rows.length > 0) {
        response.columns = result.fields.map((field) => field.name);
        response.rows = result.rows;
      }

      res.json(response);
    } finally {
      client.release();
    }
  } catch (error) {
    console.error("Query execution error:", error);

    // Handle different types of PostgreSQL errors
    let errorMessage = "Query execution failed";

    if (error.code) {
      switch (error.code) {
        case "42P01":
          errorMessage = "Table does not exist";
          break;
        case "42703":
          errorMessage = "Column does not exist";
          break;
        case "42601":
          errorMessage = "Syntax error in SQL query";
          break;
        case "23505":
          errorMessage = "Unique constraint violation";
          break;
        case "23503":
          errorMessage = "Foreign key constraint violation";
          break;
        default:
          errorMessage = `Database error: ${error.message}`;
      }
    } else {
      errorMessage = error.message || "Unknown error occurred";
    }

    res.status(400).json({
      error: errorMessage,
      code: error.code,
      success: false,
    });
  }
});

module.exports = router;
