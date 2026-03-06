export const notFoundHandler = (req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
};

export const errorHandler = (err, req, res, _next) => {
  const statusCode = err.statusCode || 500;
  const publicMessage = statusCode >= 500 ? "Internal server error" : err.message;

  // eslint-disable-next-line no-console
  console.error(`[${req.method}] ${req.originalUrl}`, err);

  res.status(statusCode).json({
    message: publicMessage,
    ...(process.env.NODE_ENV === "development" && { debug: err.message })
  });
};
