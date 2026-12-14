import { RequestHandler } from "express";
import { eventService } from "./event.service";
import { sendResponse } from "../../utils/sendResponse";
import { parseIdParam } from "../../utils/parseId";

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

const getEventById: RequestHandler = async (req, res) => {
  const eventId = parseIdParam(req.params.id);
  const event = await eventService.getEventById(eventId);
  sendResponse(res, 200, "Event retrieved successfully", event);
};

const updateEvent: RequestHandler = async (req, res) => {
  const eventId = parseIdParam(req.params.id);
  const updatedEvent = await eventService.updateEvent(
    eventId,
    req.user!,
    req.body,
  );
  sendResponse(res, 200, "Event updated successfully", updatedEvent);
};
const deleteEvent: RequestHandler = async (req, res) => {
  const eventId = parseIdParam(req.params.id);
  await eventService.deleteEvent(eventId, req.user!);
  sendResponse(res, 200, "Event deleted successfully", null);
};
export const eventController = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};
