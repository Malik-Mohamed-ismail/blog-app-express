// error handling middleware
const errorHandler = (err, req, res, next) => {
  res.status(err.status || 500);
  res.render("error", {
    title: "Error", // Add this line
    message: err.message || "An unexpected error occurred.",
    error: err,
  });
};

export default errorHandler;
