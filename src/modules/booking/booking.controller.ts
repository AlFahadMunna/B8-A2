import { RequestHandler } from "express";
import { bookingService } from "./booking.service";
import { sendResponse } from "../../utils/sendResponse";

const createBooking: RequestHandler = async (req, res) => {
  const booking = await bookingService.createBooking(req.user!.id, req.body);
  sendResponse(res, 201, "Tickets booked successfully", booking);
};

export const bookingController = {
  createBooking,
};
