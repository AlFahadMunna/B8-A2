import { RequestHandler } from "express";
import { bookingService } from "./booking.service";
import { sendResponse } from "../../utils/sendResponse";

const createBooking: RequestHandler = async (req, res) => {
  const booking = await bookingService.createBooking(req.user!.id, req.body);
  sendResponse(res, 201, "Tickets booked successfully", booking);
};

const getUserBookings: RequestHandler = async (req, res) => {
  const bookings = await bookingService.getUserBookings(req.user!.id);
  sendResponse(res, 200, "Bookings retrieved successfully", bookings);
};

export const bookingController = {
  createBooking,
  getUserBookings,
};
