import { pool } from "../../config/db";
import { IEvent } from "./event.interface";

const createEvent = async (organizerId: number, payload: IEvent) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  // available_seats always starts equal to total_seats
  const result = await pool.query<IEvent>(
    `INSERT INTO events (
      title, description, category, date, location,
      total_seats, available_seats, price, organizer_id
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING *`,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      total_seats,
      price,
      organizerId,
    ],
  );

  return result.rows[0];
};

export const eventService = {
  createEvent,
};
