import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT;

//Middleware

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use(rateLimiter);
app.use((req, res, next) => {
  console.log(`Request method: ${req.method} & Request URL: ${req.url}`);
  next();
});
app.use("/api/notes", userRoutes);
connectDB().then(() => {
  app.listen(PORT, () => console.log(`server running on port: ${PORT}`));
});
