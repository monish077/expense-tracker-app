// backend/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "No token, authorization denied" });
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Make sure we always have req.user.id
    req.user = decoded;
    req.user.id = decoded.id || decoded._id;   // Handle both cases

    console.log("✅ Auth Success - User ID:", req.user.id);

    next();
  } catch (err) {
    console.error("JWT ERROR:", err.message);
    res.status(401).json({ msg: "Invalid token" });
  }
};