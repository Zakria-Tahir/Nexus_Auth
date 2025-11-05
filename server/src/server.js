import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/dbConnection.js";

import authRouter from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";

import errorHandling from "./middlewares/errorHandler.js";


dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/auth", authRouter);
app.use("/api/user", userRoutes);
app.use("/api/profile", profileRoutes);

// Error handling middleware
app.use(errorHandling);

// Testing DB connection
app.get("/", async (req, res) => {
  const result = await db.query("SELECT current_database()");
  res.send(`Database name is : ${result.rows[0].current_database}`);
});

// Server running
app.listen(port, async () => {
  try {
    await db.query("SELECT 1");
    console.log("Database connection OK");
  } catch (err) {
    console.error("Database connection failed:", err.message || err);
  }
  console.log(`Server is running on port ${port}`);
});
