import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import morgan from "morgan";
import connectDB from "./config/db";
import memberRoutes from "./routes/memberRoutes";
import kegiatanRoutes from "./routes/kegiatanRoutes";
import beritaRoutes from "./routes/beritaRoutes";

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic route
app.get("/", (req, res) => {
  res.send("Pramuka API is running...");
});

// Import Routes
app.use("/api/members", memberRoutes);
app.use("/api/kegiatan", kegiatanRoutes);
app.use("/api/berita", beritaRoutes);

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
