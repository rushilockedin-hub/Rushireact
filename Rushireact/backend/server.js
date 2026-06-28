import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
//import productRoutes from "./routes/productRoutes.js";

dotenv.config();
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
//app.use("/api/products", productRoutes);

// Connect MongoDB
// Connect MongoDB
console.log(process.env.MONGO_URI);
mongoose
  .connect(process.env.MONGO_URI, {
    family: 4
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));
