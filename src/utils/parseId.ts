import { AppError } from "./AppError";

export const parseIdParam = (rawId: string | string[] | undefined): number => {
  const id = Number(rawId);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(400, "Invalid ID parameter");
  }

  return id;
};
