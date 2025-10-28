import express from "express";
import "dotenv/config";
import globalRouter from "./router";

export default function buildServer() {
  const server = express();

  server.use(express.json());

  server.get("/", (req, res) => {
    res.status(200).json({
      success: true,
      message: "Hello world",
    });
  });

  server.use("/api", globalRouter);

  return server;
}
