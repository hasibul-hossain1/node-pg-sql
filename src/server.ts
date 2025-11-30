import express from "express";
import { Pool } from "pg";


const app = express();
const port = 5000;

app.use(express.json());

const pool = new Pool({
  connectionString:'postgresql://neondb_owner:npg_QP5r7vSNIoUk@ep-square-darkness-ahsm14ki-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
});

const initDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        name VARCHAR(200) NOT NULL,
        email VARCHAR(200) UNIQUE NOT NULL,
        age INT,
        phone VARCHAR(15) UNIQUE NOT NULL,
        address VARCHAR(200) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log("✅ Database initialized");
  } catch (error) {
    console.error("❌ DB Init Failed:", error);
    process.exit(1);
  }
};

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.post("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "This server is working",
  });
});

const startServer = async () => {
  await initDB();

  app.listen(port, () => {
    console.log(`✅ Server running on port ${port}`);
  });
};

startServer();
