import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

async function authMiddleware(req, res, next) {
  try {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user; // <-- this is the key
    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized" });
  }
}

export default authMiddleware;
