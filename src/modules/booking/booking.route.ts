import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware";
import { validateBody } from "../../middleware/validate.middleware";
import { bookingController } from "./booking.controller";
import { createBookingSchema } from "./booking.validation";
import { eventController } from "../event/event.controller";
const bookingRouter = Router();

bookingRouter.post(
  "/",
  authenticate,
  validateBody(createBookingSchema),
  bookingController.createBooking,
);
bookingRouter.get("/", authenticate, bookingController.getUserBookings);

bookingRouter.delete("/:id", authenticate, eventController.deleteEvent);

export default bookingRouter;
