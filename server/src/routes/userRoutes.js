import express from "express";
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

// A Router is a mini Express app. It groups related routes together so
// app.js stays clean. Here, every route is relative to wherever this
// router gets mounted (we mount it at /api/users in app.js).
const router = express.Router();

router.route("/").get(getUsers).post(createUser);
router.route("/:id").get(getUserById).put(updateUser).delete(deleteUser);

export default router;
