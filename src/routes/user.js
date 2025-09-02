import express from "express";
import { handleUserLogin, handleUserSignup } from "../controllers/user.js";
import User from "../models/user.js";
import { isLoggedIn, isRole } from "../middlewares/auth.js";
import multer from "multer";

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(
      null,
      "/Users/keshavverma/Desktop/git hub/ssr-notde-js/express-server/src/uploads"
    );
  },
  filename: function (req, file, cb) {
    // Replace unsafe characters
    const safeName = file.originalname.replace(/[^\w.-]/g, "_");
    cb(null, Date.now() + "-" + safeName);
  },
});

const upload = multer({ storage: storage });

// static routes:
router.get("/login", (req, res) => {
  res.status(200).render("login", {
    title: "Login Page",
  });
});

router.get("/signup", (req, res) => {
  res.status(200).render("signup", {
    title: "Signup Page",
  });
});

router.get("/my", isLoggedIn, async (req, res) => {
  const users = await User.find({ _id: req.user.id });
  res.status(200).render("user", {
    users: users,
  });
});

router.get("/all", isLoggedIn, isRole("admin"), async (req, res) => {
  const users = await User.find();
  res.status(200).render("user", {
    users: users,
  });
});

router.post("/login", handleUserLogin);

router.post("/signup", upload.single("image"), handleUserSignup);

export { router };
