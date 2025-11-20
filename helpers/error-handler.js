function errorHandler(err, req, res, next) {

  // لو err undefined أو مش Error → مرر للـ next
  if (!err) {
    return next();
  }

  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({ message: "The user is not authorized" });
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }

  // Default error response
  return res.status(500).json({ message: err.message || 'Internal Server Error' });
}

module.exports = errorHandler;
