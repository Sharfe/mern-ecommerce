import jwt from "jsonwebtoken";

// A JWT (JSON Web Token) is a signed string that proves "this user is logged in".
// We put the user's id inside it and sign it with our secret. The client stores
// this token and sends it back on every request. Because it's signed, nobody can
// forge or tamper with it without knowing JWT_SECRET.
export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "30d", // token is valid for 30 days
  });
};
