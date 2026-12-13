import { pool } from "../../config/db";
import { AppError } from "../../utils/AppError";
import { jwtHelpers } from "../../utils/jwtHelpers";
import { passwordHelpers } from "../../utils/passwordHelpers";
import { ILogin, IUser } from "./auth.interface";

const signup = async (payload: IUser) => {
  const { name, email, password, role } = payload;

  const existingUser = await pool.query(
    "SELECT id FROM users WHERE email = $1",
    [email],
  );

  if (existingUser.rows.length > 0) {
    throw new AppError(409, "Email is already registered");
  }

  const hashedPassword = passwordHelpers.hashPassword(password);

  const result = await pool.query(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, role, created_at, updated_at`,
    [name, email, hashedPassword, role],
  );

  return result.rows[0];
};
const login = async (payload: ILogin) => {
  const { email, password } = payload;
  const isUserExists = await pool.query<IUser>(
    "SELECT * FROM users WHERE email = $1",
    [email],
  );

  const user = isUserExists.rows[0];

  if (!user || !passwordHelpers.compareHash(password, user.password)) {
    throw new AppError(401, "Invalid Email or Password");
  }
  const token = jwtHelpers.generateToken({ id: user.id, role: user.role });
  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

export const authService = {
  signup,
  login,
};
