// middleware/requestLogger.js
import { log } from "../utils/logger.js";

export const requestLogger = (req, res, next) => {
  const userId = req.user?.id || "guest";
  log("HTTP request", {
    method: req.method,
    url: req.originalUrl,
    by: userId,
    body: {
      ...req.body,
      password: req.body?.password ? "[REDACTED]" : undefined,
    },
    params: req.params,
    query: req.query,
  });
  next();
};
