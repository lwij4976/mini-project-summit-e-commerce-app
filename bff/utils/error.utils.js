const errorHandler = (status, message, errorCode = 'UNKNOWN_ERROR') => {
  const error = new Error(message);
  error.status = status || 500;
  error.errorCode = errorCode;
  return error;
};

export default errorHandler;