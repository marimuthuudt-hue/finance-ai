import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// ✅ middlewares must be FUNCTIONS
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// simple test route
app.get("/", (req, res) => {
  res.send("Finance AI backend running ✔️");
});

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
