import { pool } from "../../config/db";
import { AppError } from "../../utils/AppError";
import { IEvent } from "./event.interface";

const createEvent = async (organizerId: number, payload: IEvent) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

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

const getAllEvents = async (search?: string) => {
  const trimmedSearch = search?.trim();

  if (trimmedSearch) {
    const result = await pool.query(
      `SELECT * FROM events
       WHERE title ILIKE $1 OR description ILIKE $1
       ORDER BY created_at DESC`,
      [`%${trimmedSearch}%`],
    );
    return result.rows;
  }

  const result = await pool.query(
    "SELECT * FROM events ORDER BY created_at DESC",
  );
  return result.rows;
};

const getEventById = async (eventId: number) => {
  const result = await pool.query(
    `SELECT
      e.id,
      e.title,
      e.description,
      e.category,
      e.date,
      e.location,
      e.total_seats,
      e.available_seats,
      e.price,
      e.organizer_id,
      e.created_at,
      e.updated_at,
      u.id AS org_id,
      u.name AS org_name,
      u.email AS org_email
    FROM events e
    JOIN users u ON u.id = e.organizer_id
    WHERE e.id = $1`,
    [eventId],
  );

  const row = result.rows[0];
  if (!row) {
    throw new AppError(404, "Event not found");
  }

  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    date: row.date,
    location: row.location,
    total_seats: row.total_seats,
    available_seats: row.available_seats,
    price: row.price,
    organizer_id: row.organizer_id,
    organizer: {
      id: row.org_id,
      name: row.org_name,
      email: row.org_email,
    },
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
};

export const eventService = {
  createEvent,
  getAllEvents,
  getEventById,
};
