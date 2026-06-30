// Two pieces of middleware that run at the very end of the request pipeline.

// 1) Catches requests to routes that don't exist (e.g. GET /api/nope).
export const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Not Found - ${req.originalUrl}`));
};

// 2) Central error handler. Any `next(error)` or thrown error in a controller
//    ends up here, so you handle errors in ONE place instead of every route.
//    Express recognizes this as an error handler because it has 4 arguments.
export const errorHandler = (err, req, res, next) => {
  // If a controller set a status (like 404) keep it; otherwise default to 500.
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  res.status(statusCode).json({
    message: err.message,
    // Only leak the stack trace while developing, never in production.
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
  });
};
