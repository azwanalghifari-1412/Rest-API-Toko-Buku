module.exports = (req, res, next) => {
  const ts = Math.floor(Date.now() / 1000);
  console.log(`[${ts}] ${req.method} ${req.originalUrl}`);
  next();
};
