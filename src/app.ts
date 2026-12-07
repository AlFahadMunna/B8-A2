import express from "express";
import cors from "cors";
import authRouter from "./modules/auth/auth.route";
import eventRouter from "./modules/event/event.route";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send({ success: true, message: "hello world" });
});
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/event", eventRouter);

export default app;
