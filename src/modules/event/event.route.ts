import { Router } from "express";
import { eventController } from "./event.controller";
import { authenticate, authorize } from "../../middleware/auth.middleware";

const eventRouter = Router();

eventRouter.get("/", eventController.getAllEvents);
eventRouter.get("/:id", eventController.getEventById);

eventRouter.post(
  "/",
  authenticate,
  authorize("organizer"),
  eventController.createEvent,
);

export default eventRouter;
