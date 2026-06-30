import User from "../models/User.js";

// Controllers hold the actual logic for each route.
// Keeping logic here (instead of inside the route file) keeps routes thin
// and makes the logic easy to test and reuse.
//
// Each function is an async (req, res, next) handler.
// We wrap DB calls in try/catch and forward errors to `next(error)`, which
// hands them to our central error-handling middleware.

// GET /api/users  ->  list users with search + filter + sort + pagination
// Supported query params (all optional):
//   ?search=ali        -> matches name OR email (case-insensitive)
//   ?role=admin        -> filter by role
//   ?sortBy=name       -> field to sort on (name|email|createdAt|age)
//   ?order=asc|desc    -> sort direction (default desc)
//   ?page=1&limit=10   -> pagination
export const getUsers = async (req, res, next) => {
  try {
    const { search = "", role, sortBy = "createdAt", order = "desc" } = req.query;
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);

    // Build a MongoDB filter object from the query params.
    const filter = {};
    if (search) {
      // $or = match any of these. $regex with option "i" = case-insensitive.
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }
    if (role) filter.role = role;

    const sort = { [sortBy]: order === "asc" ? 1 : -1 };

    // Run the count + the page query together for speed.
    const [total, users] = await Promise.all([
      User.countDocuments(filter),
      User.find(filter)
        .sort(sort)
        .skip((page - 1) * limit) // skip rows from previous pages
        .limit(limit),
    ]);

    res.json({
      users,
      page,
      pages: Math.ceil(total / limit), // total number of pages
      total,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/users/:id  ->  one user by id
export const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};

// POST /api/users  ->  create a user
export const createUser = async (req, res, next) => {
  try {
    const { name, email, age } = req.body;
    const user = await User.create({ name, email, age });
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};

// PUT /api/users/:id  ->  update a user
export const updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,          // return the updated doc, not the old one
      runValidators: true, // re-run schema validation on update
    });
    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/users/:id  ->  delete a user
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }
    res.json({ message: "User deleted" });
  } catch (error) {
    next(error);
  }
};
