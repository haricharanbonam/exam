import connectDB from "./db/Connection.js";
import dotenv from "dotenv";
import express from "express";
import { app } from "./app.js";
dotenv.config({
  path: "./.env",
});
const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => {
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`❌ Port ${PORT} is already in use!`);
    process.exit(1);
  } else {
    console.error(err);
  }
});
  })
  .catch(() => {
    console.log("mongodb connection error");
  });
