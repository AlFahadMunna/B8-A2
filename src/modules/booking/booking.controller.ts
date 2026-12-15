import { RequestHandler } from "express";
import { bookingService } from "./booking.service";
import { sendResponse } from "../../utils/sendResponse";
import { parseIdParam } from "../../utils/parseId";
import { eventService } from "../event/event.service";

const createBooking: RequestHandler = async (req, res) => {
  const booking = await bookingService.createBooking(req.user!.id, req.body);
  sendResponse(res, 201, "Tickets booked successfully", booking);
};

const getUserBookings: RequestHandler = async (req, res) => {
  const bookings = await bookingService.getUserBookings(req.user!.id);
  sendResponse(res, 200, "Bookings retrieved successfully", bookings);
};

const deleteEvent: RequestHandler = async (req, res) => {
  const eventId = parseIdParam(req.params.id);
  await eventService.deleteEvent(eventId, req.user!);
  sendResponse(res, 200, "Event deleted successfully", null);
};

export const bookingController = {
  createBooking,
  getUserBookings,
  deleteEvent,
};
