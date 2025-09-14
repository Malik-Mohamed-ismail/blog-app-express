import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    req.flash("error", "Please log in first");
    return res.redirect("/auth/login");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Make user data available on the request object
    res.locals.user = decoded; // Make user data available for views
    next();
  } catch (err) {
    res.clearCookie("token");
    req.flash("error", "Session expired. Please log in again");
    return res.redirect("/auth/login");
  }
};
