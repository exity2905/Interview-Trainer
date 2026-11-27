import express from "express";
import { questions } from "./questions"
import cors from "cors";

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.get("/health", (req, res) => {
  res.json({messege: "Server is running"});
});

app.get("/questions", (req, res) => {
  res.json(questions);
});
app.listen(3001, () => {
  console.log("Server: http://localhost:3001");
});