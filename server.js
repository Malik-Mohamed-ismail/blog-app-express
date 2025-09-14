import express from "express";
import dotenv from "dotenv";
dotenv.config();
import bodyParser from "body-parser";
import compression from "compression";
import connectRid from "connect-rid";
import cookieParser from "cookie-parser";
import cors from "cors";
import methodOverride from "method-override";
// import nodeNotifier from "node-notifier";
import morgan from "morgan";
import session from "express-session";
import connectDB from "./config/db_config.js";
import expressLayouts from "express-ejs-layouts";
import errorHandler from "./middleware/errorHandler.js";

import flash from "connect-flash";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(compression());
app.use(connectRid());
app.use(methodOverride("_method")); // Must be after body-parser
app.use(cookieParser());
app.use(cors());
app.use(morgan("dev"));

// Session middleware - must be placed before flash middleware
app.use(
  session({
    secret: process.env.SESSION_SECRET || "a-very-strong-secret", // Use an environment variable for your secret
    resave: false,
    saveUninitialized: true,
    cookie: { secure: process.env.NODE_ENV === "production" }, // Use secure cookies in production
  })
);
app.use(expressLayouts);
app.use(flash());

// middleware to make flash messages available in all views
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

// Set the layout file
app.set("layout", "layouts/main");

// Set EJS as the templating engine
app.set("view engine", "ejs");
app.set("views", "views");
app.use(express.static("public"));

// uploads folder
app.use("/uploads", express.static("uploads"));

// Public routes
import authRoutes from "./routes/auth-routes.js";
app.use("/auth", authRoutes);

// Protected routes
import { authMiddleware } from "./middleware/authMiddleware.js";
app.use(authMiddleware); // All routes below this are now protected
import postRoutes from "./routes/blog-routes.js";
app.use("/", postRoutes);

// Error Handler Middleware
app.use(errorHandler);

app.listen(PORT, () => {
  // nodeNotifier.notify({
  //   title: "Express App",
  //   message: `Server is running on http://localhost:${PORT}`,
  // });
  connectDB();
  console.log(`Server is running on http://localhost:${PORT}`);
});
