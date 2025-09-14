import * as UserService from "../services/auth-services.js";

// register page
export const register = (req, res, next) => {
  res.render("pages/register", { title: "Register" });
};

// [post] register user
export const registerUser = async (req, res, next) => {
  try {
    const userData = req.body;
    const imageProfile = req.file ? req.file.filename : undefined; // Only filename, not path
    if (imageProfile) {
      userData.imageProfile = imageProfile;
    }
    const newUser = await UserService.registerUser(userData);
    res.cookie("token", newUser.token, { httpOnly: true });
    req.flash("success", "Registration successful!");
    res.redirect("/home"); // Redirect to home or login page after registration
    // res.status(201).json({ user: newUser });
  } catch (error) {
    req.flash("error", "Registration failed: " + error.message);
    res.redirect("/auth/register");
  } finally {
    console.log("Registration attempt finished");
  }
};

// login page
export const login = (req, res, next) => {
  res.render("pages/login", { title: "Login" });
};

// [post] login user
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await UserService.loginUser(email, password);
    res.cookie("token", user.token, { httpOnly: true });
    req.flash("success", "Login successful!");
    res.redirect("/home"); // Redirect to home page after login
    // res.status(200).json({ user });
  } catch (error) {
    req.flash("error", "Login failed: " + error.message);
    res.redirect("/auth/login");
  } finally {
    console.log("Login attempt finished");
  }
};

// [post] logout user
export const logoutUser = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    await UserService.logoutUser(token);
    res.clearCookie("token");
    req.flash("success", "You have been logged out successfully.");
    res.redirect("/auth/login"); // Redirect to login page after logout
    // res.status(200).json({ message: "User logged out successfully" });
  } catch (error) {
    req.flash("error", "Logout failed: " + error.message);
    res.redirect("/"); // Redirect to home on logout error
  } finally {
    console.log("Logout attempt finished");
  }
};
