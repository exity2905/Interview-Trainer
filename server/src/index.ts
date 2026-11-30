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
    const technology = req.query.technology
    const topic = req.query.topic
    const result = await pool.query(
      "SELECT id, topic, text, explanation FROM questions WHERE technology = $1 AND topic = $2 ORDER BY id",
  [technology, topic]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Failed to load questions:", error);

    res.status(500).json({
      message: "Failed to load questions",
    });
  }
});



app.get("/technologies", async (req, res) => {
  try {
    const result = await pool.query(
  `SELECT id, label, image_url
  FROM technologies
  ORDER BY sort_order`
  );
  res.json(result.rows)
}
   catch (error) {
    console.error("Failed to load technologies:", error);

    res.status(500).json({
      message: "Failed to load technologies",
    });
  }})


  app.get("/topics", async (req,res) => {
    try {
      const technology = req.query.technology
      const result = await pool.query(
        `SELECT id, label, image_url
        FROM topics
        WHERE technology = $1
        ORDER BY sort_order`,
        [technology]
      )
      res.json(result.rows)
    } catch (error) {
      console.error("Failed to load topics:", error);

    res.status(500).json({
      message: "Failed to load topics",
    });
    }
  })
  

app.listen(3001, () => {
  console.log("Server: http://localhost:3001");
});