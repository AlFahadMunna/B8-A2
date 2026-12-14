import { Router } from "express";
import { eventController } from "./event.controller";
import { authenticate, authorize } from "../../middleware/auth.middleware";
import { validateBody } from "../../middleware/validate.middleware";
import { createEventSchema, updateEventSchema } from "./event.validation";

const eventRouter = Router();

eventRouter.get("/", eventController.getAllEvents);
eventRouter.get("/:id", eventController.getEventById);

eventRouter.post(
  "/",
  authenticate,
  authorize("organizer"),
  validateBody(createEventSchema),
  eventController.createEvent,
);
eventRouter.patch(
  "/:id",
  authenticate,
  validateBody(updateEventSchema),
  eventController.updateEvent,
);

eventRouter.delete("/:id", authenticate, eventController.deleteEvent);

export default eventRouter;
