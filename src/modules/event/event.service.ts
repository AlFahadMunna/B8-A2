import { pool } from "../../config/db";
import { JwtUserPayload } from "../../middleware";
import { AppError } from "../../utils/AppError";
import { IEvent, UpdateEventInput } from "./event.interface";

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

const updateEvent = async (
  eventId: number,
  user: JwtUserPayload,
  payload: UpdateEventInput,
) => {
  const existingResult = await pool.query(
    "SELECT * FROM events WHERE id = $1",
    [eventId],
  );

  const existingEvent = existingResult.rows[0];
  if (!existingEvent) {
    throw new AppError(404, "Event not found");
  }

  if (user.role !== "organizer" || existingEvent.organizer_id !== user.id) {
    throw new AppError(
      403,
      "Forbidden: You can only update events that you created",
    );
  }

  const allowedFields = [
    "title",
    "description",
    "category",
    "date",
    "location",
    "total_seats",
    "price",
  ] as const;

  const setClauses: string[] = [];
  const values: unknown[] = [];

  for (const field of allowedFields) {
    const value = payload[field];
    if (value !== undefined) {
      values.push(value);
      setClauses.push(`${field} = $${values.length}`);
    }
  }

  if (payload.total_seats !== undefined) {
    const soldResult = await pool.query<{ sold: number }>(
      `SELECT COALESCE(SUM(tickets_booked), 0)::int AS sold
       FROM bookings
       WHERE event_id = $1 AND status = 'confirmed'`,
      [eventId],
    );

    const soldTickets = soldResult.rows[0]?.sold ?? 0;
    const newAvailableSeats = payload.total_seats - soldTickets;

    if (newAvailableSeats < 0) {
      throw new AppError(
        400,
        "Total seats cannot be lower than already confirmed booked tickets",
      );
    }

    values.push(newAvailableSeats);
    setClauses.push(`available_seats = $${values.length}`);
  }

  values.push(eventId);
  const updateQuery = `
    UPDATE events
    SET ${setClauses.join(", ")}, updated_at = NOW()
    WHERE id = $${values.length}
    RETURNING *
  `;

  const updatedResult = await pool.query(updateQuery, values);
  return updatedResult.rows[0];
};

const deleteEvent = async (eventId: number, user: JwtUserPayload) => {
  const existingResult = await pool.query<{ id: number; organizer_id: number }>(
    "SELECT id, organizer_id FROM events WHERE id = $1",
    [eventId],
  );

  const existingEvent = existingResult.rows[0];
  if (!existingEvent) {
    throw new AppError(404, "Event not found");
  }

  if (user.role !== "organizer" || existingEvent.organizer_id !== user.id) {
    throw new AppError(
      403,
      "Forbidden: You can only delete events that you created",
    );
  }

  const confirmedResult = await pool.query<{ count: number }>(
    `SELECT COUNT(*)::int AS count
     FROM bookings
     WHERE event_id = $1 AND status = 'confirmed'`,
    [eventId],
  );

  const confirmedCount = confirmedResult.rows[0]?.count ?? 0;
  if (confirmedCount > 0) {
    throw new AppError(
      400,
      "Cannot delete event because it has confirmed bookings",
    );
  }

  await pool.query("DELETE FROM events WHERE id = $1", [eventId]);
};

export const eventService = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};
