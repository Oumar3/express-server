const verificationData = (req, res, next) => {
    const { id, title, content } = req.body;
    if (!id) {
        return res.status(400).json({ message: 'id is required' });
    }
    if (!title) {
        return res.status(400).json({ message: 'title is required' });
    }
    if (!content) {
        return res.status(400).json({ message: 'content is required' });
    }
    next();
};


const ErrorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);

  let statusCode = 500;
  let message = 'Server Error';

  // Erreurs de validation des données
  if (typeof err === 'string') {
    statusCode = 400;
    message = err;
  }
  
  // Erreurs d'authentification
  else if (err.name === 'UnauthorizedError' || err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Unauthorized access';
  }

  // Erreurs de validation
  else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Invalid data provided';
  }

  // Erreurs de format ID (MongoDB)
  else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid ID format';
  }

  // Erreurs 404 - Resource not found
  else if (err.name === 'NotFoundError' || err.statusCode === 404) {
    statusCode = 404;
    message = 'Resource not found';
  }

  // Erreurs de base de données courantes
  else if (err.code) {
    switch (err.code) {
      case 11000: // Duplicate key
        statusCode = 409;
        message = 'Data already exists';
        break;
      case 'ECONNREFUSED': // DB connection refused
        statusCode = 503;
        message = 'Database unavailable';
        break;
      case 'ETIMEDOUT': // Timeout
        statusCode = 408;
        message = 'Request timeout';
        break;
      default:
        statusCode = 500;
        message = 'Database error';
    }
  }

  // Erreurs HTTP courantes
  else if (err.statusCode) {
    statusCode = err.statusCode;
    message = err.message || 'Request failed';
  }

  res.status(statusCode).json({
    success: false,
    message
  });
};

module.exports = { verificationData, ErrorHandler };