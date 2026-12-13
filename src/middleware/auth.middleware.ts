import jwt from "jsonwebtoken";
import config from "../config";
import { AppError } from "../utils/AppError";
import { JwtUserPayload, UserRole } from ".";
import { NextFunction, Request, RequestHandler, Response } from "express";

export const authenticate: RequestHandler = (req, _res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return next(
      new AppError(401, "Unauthorized: Authorization token is required"),
    );
  }

  const trimmed = authHeader.trim();

  let token = trimmed;
  if (trimmed.toLowerCase().startsWith("bearer ")) {
    token = trimmed.slice(7).trim();
  } else if (trimmed.toLowerCase() === "bearer") {
    token = "";
  }

  if (!token) {
    return next(new AppError(401, "Unauthorized: Invalid token format"));
  }

  try {
    const decoded = jwt.verify(token, config.jwt_secret) as JwtUserPayload;

    if (
      typeof decoded.id !== "number" ||
      (decoded.role !== "attendee" && decoded.role !== "organizer")
    ) {
      return next(new AppError(401, "Unauthorized: Invalid token payload"));
    }

    req.user = {
      id: decoded.id,
      role: decoded.role,
    };

    next();
  } catch {
    return next(new AppError(401, "Unauthorized: Invalid or expired token"));
  }
};

export const authorize = (...allowedRoles: UserRole[]) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError(401, "Unauthorized: Please log in first"));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new AppError(
          403,
          "Forbidden: You do not have permission to perform this action",
        ),
      );
    }

    next();
  };
};
