// server/middleware/auth.middleware.js
const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    const token = req.cookies?.token;

    // 🔒 No token → pretend route does NOT exist
    if (!token) {
      return res.status(404).send(`Cannot ${req.method} ${req.originalUrl}`);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (err) {
    // 🔒 Invalid token → same fake response
    return res.status(404).send(`Cannot ${req.method} ${req.originalUrl}`);
  }
};
