import express from "express";
import { success } from "zod";

const app = express();

app.get("/", (req, res) => {
  res.send({ success: true, message: "hello world" });
});

export default app;
