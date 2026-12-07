import { Router } from "express";

const eventRouter = Router();

eventRouter.post("/", eventController.createEvent);

export default eventRouter;
