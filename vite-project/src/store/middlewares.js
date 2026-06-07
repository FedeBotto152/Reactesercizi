export const loggingMiddleware = (store) => (next) => (action) => {
  console.log("Action:", action);
  return next(action);
};

export const delayMiddleware = (store) => (next) => (action) => {
  setTimeout(() => {
    next(action);
  }, 500);
};