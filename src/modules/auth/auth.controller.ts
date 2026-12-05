import { RequestHandler } from "express";
import { authService } from "./auth.service";

const signup: RequestHandler = async (req, res, next) => {
  try {
    const result = await authService.signup(req.body);
    res.send({ message: "User Registered Successfully", data: result });
  } catch (error: unknown) {
    res.send({
      message: error instanceof Error ? error.message : "Something went wrong",
      data: error,
    });
  }
};
export const authController = {
  signup,
};
