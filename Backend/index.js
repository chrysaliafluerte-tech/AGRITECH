import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db/config.js";
import apiRoutes from "./routes/index.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 6001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Agri-Tech API running");
});

app.use("/api", apiRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
