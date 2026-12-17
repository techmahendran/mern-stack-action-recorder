import express from "express";
import cors from "cors";
import path from 'path'
import dns from "dns"; 
import "dotenv/config";

import connectDB from "./config/db.js";
import actionsRoutes from "./routes/actions.js";

const PORT = process.env.PORT || 5000;

const app = express();

app.use(express.json());

dns.setServers(["1.1.1.1", "8.8.8.8"]);

app.use("/api/actions", actionsRoutes);

const __dirname = path.resolve();

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "frontend", "dist")));

  app.use((req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
  });
}

// Connect database first, then start server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
