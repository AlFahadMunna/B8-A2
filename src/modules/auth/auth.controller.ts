import { RequestHandler } from "express";
import { authService } from "./auth.service";
import { email } from "zod";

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
const login: RequestHandler = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await authService.login(email, password);
    res.send({ message: "User LoggedIn Successfully", data: { user, token } });
  } catch (error: unknown) {
    res.send({
      message: error instanceof Error ? error.message : "Something went wrong",
      data: error,
    });
  }
};
export const authController = {
  signup,
  login,
};
