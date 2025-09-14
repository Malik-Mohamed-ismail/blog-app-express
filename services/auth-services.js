import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import { generateToken, verifyToken } from "../utility/jwt.js";
// handle all logic related to user authentication
// e.g., register, login, logout, password reset

export const registerUser = async (userData) => {
  try {
    if (!userData.username || !userData.email || !userData.password) {
      throw new Error("All fields are required");
    }
    // hash password before saving to database
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userData.password, salt);
    userData.password = hashedPassword;
    const newUser = new User(userData);
    await newUser.save();

    // generateToken
    newUser.token = generateToken(newUser);
    return newUser;
  } catch (error) {
    // Re-throw the original error to be caught by the controller
    throw error;
  }
};

// login user
export const loginUser = async (email, password) => {
  try {
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error("User not found");
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error("Invalid credentials");
    }
    // generateToken
    user.token = generateToken(user);
    return user;
  } catch (error) {
    // Re-throw the original error to be caught by the controller
    throw error;
  }
};

// logout user
export const logoutUser = async (token) => {
  try {
    // verifyToken
    const decoded = verifyToken(token);
    if (!decoded) {
      throw new Error("Invalid token");
    }
    // find user and remove token
    const user = await User.findById(decoded.id);
    if (!user) {
      throw new Error("User not found");
    }
    user.token = null;
    await user.save();
    return { message: "User logged out successfully" };
  } catch (error) {
    // Re-throw the original error to be caught by the controller
    throw error;
  }
};
