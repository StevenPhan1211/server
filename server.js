import express from "express";
import cors from "cors";
import taskRoutes from "./src/routes/taskRoutes.js";
import { connectDB } from "./src/configs/db.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 3000; // 46:48

const app = express();
app.use(cors());

app.use(express.json());

app.use("/api/tasks", taskRoutes);

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
});
