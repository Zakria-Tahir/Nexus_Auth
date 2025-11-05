export const time = () => new Date().toISOString();

export const log = (...args) => {
  // lightweight wrapper so we can later route logs to a logger system
  console.log(`[${time()}]`, ...args);
};

export const error = (...args) => {
  console.error(`[${time()}] ERROR:`, ...args);
};
