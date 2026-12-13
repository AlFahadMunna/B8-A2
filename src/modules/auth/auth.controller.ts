import { RequestHandler } from "express";
import { authService } from "./auth.service";
import { sendResponse } from "../../utils/sendResponse";

const signup: RequestHandler = async (req, res) => {
  const user = await authService.signup(req.body);
  sendResponse(res, 201, "User registered successfully", user);
};
const login: RequestHandler = async (req, res) => {
  const data = await authService.login(req.body);
  sendResponse(res, 200, "Login successful", data);
};
export const authController = {
  signup,
  login,
};
