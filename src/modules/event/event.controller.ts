import { RequestHandler } from "express";
import { eventService } from "./event.service";
import { sendResponse } from "../../utils/sendResponse";

const createEvent: RequestHandler = async (req, res) => {
  const event = await eventService.createEvent(req.user!.id, req.body);
  sendResponse(res, 201, "Event created successfully", event);
};

const getAllEvents: RequestHandler = async (req, res): Promise<void> => {
  const search =
    typeof req.query.search === "string" ? req.query.search : undefined;
  const events = await eventService.getAllEvents(search);
  sendResponse(res, 200, "Events retrieved successfully", events);
};

export const eventController = {
  createEvent,
  getAllEvents,
};
