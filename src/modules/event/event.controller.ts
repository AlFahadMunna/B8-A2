import { RequestHandler } from "express";
import { eventService } from "./event.service";

const createEvent: RequestHandler = async (req, res) => {
  try {
    const event = await eventService.createEvent(req.user!.id, req.body);
    res.send({ message: "Event created successfully", data: event });
  } catch (error: unknown) {
    res.send({
      message: error instanceof Error ? error.message : "Something went wrong",
      data: error,
    });
  }
};

export const eventController = {
  createEvent,
};
