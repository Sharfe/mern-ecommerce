import jwt from "jsonwebtoken";
import User from "../models/User.js";

// `protect` is a gatekeeper. Put it in front of any route that should only be
// accessible to logged-in users. It runs BEFORE the controller.
//
// How it works:
// 1) The client sends the token in a header: "Authorization: Bearer <token>"
// 2) We verify the token's signature with JWT_SECRET (proves it's genuine).
// 3) We look up the user and attach them to req.user for the controller to use.
// 4) If anything is wrong/missing, we reject with 401 and the controller never runs.
export const protect = async (req, res, next) => {
  try {
    let token;
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1]; // grab the part after "Bearer "
    }

    if (!token) {
      res.status(401);
      throw new Error("Not authorized, no token");
    }

    // Verify + decode. Throws if the token is invalid or expired.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the user (minus password) so controllers know who is calling.
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      res.status(401);
      throw new Error("Not authorized, user no longer exists");
    }

    next(); // all good -> continue to the controller
  } catch (error) {
    res.status(401);
    next(new Error("Not authorized, token failed"));
  }
};
