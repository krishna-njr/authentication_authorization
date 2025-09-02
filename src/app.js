dotenv.config();

import express from "express";
import cors from "cors";
import connectDB from "./db/mongodb.js";
import dotenv from "dotenv";
import { router as userRoute } from "./routes/user.js";
import cookieParser from "cookie-parser";

const app = express();

// Enable CORS
app.use(cors({ origin: "*" }));

app.use(express.urlencoded({ extended: true }));
// Parse JSON bodies
app.use(express.json());

app.use(cookieParser());

// Set the view engine to EJS
app.set("view engine", "ejs");
app.set("views", "./src/views");

// Set up routes
// setRoutes(app); // example of api route :

app.use("/user", userRoute);

app.get("/", (req, res) => {
  res.status(200).render("home", {
    title: "Home Page",
  });
});

// Start the server on port 5000
const PORT = 5000;
app.listen(PORT, async () => {
  // Connect to MongoDB
  await connectDB();
  console.log(`Server is running on http://localhost:${PORT}`);
});
