
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("KIDIST Fashion Shop API is running!");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Backend server is working successfully!"
  });
});

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`KIDIST API running on port ${PORT}`);
  });
};

startServer();
