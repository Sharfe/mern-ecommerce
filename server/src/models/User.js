import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// The User schema now includes a password and a role (handy later for
// admin vs customer in a Flipkart-style app).
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false, // by default, never return the password in queries
    },
    role: {
      type: String,
      enum: ["customer", "admin"],
      default: "customer",
    },
  },
  { timestamps: true }
);

// ---- Hash the password BEFORE saving ----
// This "pre save" hook runs automatically whenever a user is created or the
// password changes. We NEVER store the raw password — only a bcrypt hash.
userSchema.pre("save", async function (next) {
  // Only re-hash if the password field actually changed.
  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// ---- Instance method to check a login password ----
// bcrypt.compare hashes the entered password and safely compares it to the
// stored hash. Returns true/false.
userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
