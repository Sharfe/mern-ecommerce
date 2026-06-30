import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";

// POST /api/auth/register  ->  create account + log in
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // 1) basic validation
    if (!name || !email || !password) {
      res.status(400);
      throw new Error("Please provide name, email and password");
    }

    // 2) make sure the email isn't already taken
    const exists = await User.findOne({ email });
    if (exists) {
      res.status(400);
      throw new Error("Email is already registered");
    }

    // 3) create the user (password gets hashed automatically by the model)
    const user = await User.create({ name, email, password });

    // 4) respond with the user info + a fresh token (auto-login after signup)
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login  ->  verify credentials + log in
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // We must explicitly ask for the password because the schema hides it
    // (select: false). Then compare it using the model's matchPassword method.
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.matchPassword(password))) {
      res.status(401); // 401 = unauthorized
      throw new Error("Invalid email or password");
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/me  ->  return the currently logged-in user (protected route)
// req.user is set by the `protect` middleware after it verifies the token.
export const getMe = async (req, res) => {
  res.json(req.user);
};
