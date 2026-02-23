import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { auth } from "./auth/auth.js";
import { toNodeHandler } from "better-auth/node";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const frontendURL = process.env.FRONTEND_URL || "http://localhost:5173";
const backendURL = process.env.BETTER_AUTH_URL || `http://localhost:${port}`;

app.use(
  cors({
    origin: [frontendURL, backendURL],
    credentials: true,
  })
);

app.use(express.json());

// mount better-auth
app.use("/api/auth", toNodeHandler(auth));

// serve frontend in production
if (process.env.NODE_ENV === "production") {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const distPath = path.resolve(__dirname, "../../frontend/dist");

  if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }
}

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
