import express from "express";
import { pool } from "./db";
import cors from "cors";

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.get("/health", (req, res) => {
  res.json({messege: "Server is running"});
});

app.get("/questions", async (req, res) => {
  try {
    const topic = req.query.topic
    const result = await pool.query(
      "SELECT id, topic, text, explanation FROM questions WHERE topic = $1 ORDER BY id",
  [   topic]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Failed to load questions:", error);

    res.status(500).json({
      message: "Failed to load questions",
    });
  }
});
app.listen(3001, () => {
  console.log("Server: http://localhost:3001");
});