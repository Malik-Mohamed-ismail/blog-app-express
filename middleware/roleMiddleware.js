export const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      req.flash("error", "Unauthorized access");
      return res.redirect("/auth/login");
    }

    if (!allowedRoles.includes(req.user.role)) {
      req.flash("error", "Access denied");
      return res.redirect("/home");
    }

    next();
  };
};
