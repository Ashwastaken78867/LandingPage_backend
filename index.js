import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import leadRoutes from "./routes/leadRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API running");
});
app.use("/api", leadRoutes);


mongoose
  .connect(process.env.MONGO_URI)
  .then((conn) => {
    console.log(`✅ MongoDB connected: ${conn.connection.name}`);

    app.listen(5000, () => {
      console.log("🚀 Server running on port 5000");
    });
  })
  .catch((error) => {
    console.error("❌ MongoDB connection failed:", error.message);
  });
