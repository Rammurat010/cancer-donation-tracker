import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "Rammurat@12345",
  database: process.env.DB_NAME || "donation_tracker",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Routes

// Get all donations
app.get("/api/donations", async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT * FROM donations 
      ORDER BY donation_date DESC
    `);
    res.json(rows);
  } catch (error) {
    console.error("Error fetching donations:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get dashboard statistics
app.get("/api/stats", async (req, res) => {
  try {
    const [totalResult] = await pool.execute(
      'SELECT SUM(amount) as total, COUNT(*) as count FROM donations WHERE status = "completed"'
    );

    const [monthlyResult] = await pool.execute(`
      SELECT 
        DATE_FORMAT(donation_date, '%Y-%m') as month,
        SUM(amount) as monthly_total,
        COUNT(*) as donation_count
      FROM donations 
      WHERE status = 'completed'
      GROUP BY DATE_FORMAT(donation_date, '%Y-%m')
      ORDER BY month DESC
      LIMIT 12
    `);

    const [recentDonations] = await pool.execute(`
      SELECT donor_name, amount, donation_date 
      FROM donations 
      WHERE status = 'completed'
      ORDER BY donation_date DESC 
      LIMIT 5
    `);

    res.json({
      totalDonations: totalResult[0].total || 0,
      donorCount: totalResult[0].count || 0,
      monthlyTrends: monthlyResult,
      recentDonations: recentDonations,
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Add new donation
app.post("/api/donations", async (req, res) => {
  try {
    const { donor_name, email, amount, payment_method } = req.body;

    const [result] = await pool.execute(
      "INSERT INTO donations (donor_name, email, amount, payment_method) VALUES (?, ?, ?, ?)",
      [donor_name, email, amount, payment_method]
    );

    res.status(201).json({
      message: "Donation added successfully",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Error adding donation:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
