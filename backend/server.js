import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import Path from "path";
import { fileURLToPath } from "url";
import connectDb from "./config/db.js";
import errorHandler from "./middleware/errorHandler.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = Path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8000;

connectDb();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(Path.join(__dirname, "public")));


app.use(errorHandler);

app.use((req, res, next) => {
  res
    .status(404)
    .json({ success: false, error: "Route Not Found", statusCode: 404 });
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
  process.exit(1);
  // Optionally, you can exit the process or perform other cleanup actions here
});
